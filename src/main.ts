import "./style.css";
import {
  ApiError,
  fetchMeta,
  sendProbe,
  type ProbeKind,
  type ProbeMeta,
  type ProbeResponse,
} from "./api";
import { detectLocale, t } from "./i18n";
import { MESSAGE_KEYS, type MessageKey } from "./i18n-keys";
import { registerServiceWorker } from "./register-sw";
import type { Locale } from "./site-config";

const APP_VERSION = "1.3.0";

type AppState = {
  locale: Locale;
  busy: boolean;
  result: ProbeResponse | null;
  meta: ProbeMeta | null;
};

const state: AppState = {
  locale: "ru",
  busy: false,
  result: null,
  meta: null,
};
const KEY_SET: ReadonlySet<string> = new Set(MESSAGE_KEYS);

function byId<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

function fmt(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (m, name: string) =>
    name in vars ? String(vars[name]) : m,
  );
}

function tr(key: MessageKey, vars?: Record<string, string | number>): string {
  return fmt(t(state.locale, key), vars);
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setStatus(message: string, isError = false): void {
  const node = byId<HTMLElement>("status");
  node.textContent = message;
  node.classList.toggle("is-error", isError);
}

function setFormError(message: string): void {
  const node = byId<HTMLElement>("form-error");
  node.textContent = message;
  node.hidden = !message;
}

function errorMessage(err: unknown): string {
  if (!(err instanceof ApiError)) return tr("err_network");
  if (err.code === "rate_limited") {
    return tr("err_rate_limited", { sec: err.retryAfter ?? 30 });
  }
  const key = `err_${err.code}` as MessageKey;
  if (KEY_SET.has(key)) return tr(key);
  if (err.detail) return err.detail;
  return tr("err_network");
}

function statusLabel(status: ProbeResponse["status"]): string {
  if (status === "accepted") return tr("statusAccepted");
  if (status === "rejected") return tr("statusRejected");
  return tr("statusBlocked");
}

function kindLabel(kind: ProbeKind): string {
  if (kind === "eicar_zip") return tr("kindEicarZip");
  if (kind === "eicar_zip_pwd") return tr("kindEicarZipPwd");
  if (kind === "eicar") return tr("kindEicar");
  return tr("kindGtube");
}

function selectedEicarKind(): ProbeKind {
  const v = byId<HTMLSelectElement>("eicar-format").value;
  if (v === "eicar_zip" || v === "eicar_zip_pwd" || v === "eicar") return v;
  return "eicar";
}

function syncEicarPwdHint(): void {
  const hint = byId<HTMLElement>("eicar-pwd-hint");
  const pwd = state.meta?.eicar_zip_password || "mailprobe";
  const format = selectedEicarKind();
  hint.hidden = format !== "eicar_zip_pwd";
  hint.textContent = tr("eicarPwdHint", { pwd });
}

function smtpHint(code?: number): string {
  if (typeof code !== "number" || code <= 0) return "";
  if (code >= 200 && code < 300) return tr("hint_250");
  if (code === 421) return tr("hint_421");
  if (code === 450 || code === 451 || code === 452) return tr("hint_450");
  if (code === 550 || code === 551 || code === 552 || code === 553) return tr("hint_550");
  if (code === 554) return tr("hint_554");
  return tr("hint_other", { code });
}

function fillDl(dl: HTMLDListElement, rows: Array<[string, string]>): void {
  dl.replaceChildren();
  for (const [k, v] of rows) {
    dl.append(el("dt", undefined, k), el("dd", undefined, v));
  }
}

function renderTrust(meta: ProbeMeta | null): void {
  const dl = byId<HTMLDListElement>("trust-meta");
  const links = byId<HTMLElement>("trust-links");
  const curl = byId<HTMLPreElement>("curl-box");
  links.replaceChildren();
  if (!meta) {
    fillDl(dl, []);
    curl.hidden = true;
    return;
  }
  const rows: Array<[string, string]> = [
    [tr("metaFrom"), meta.mail_from || "—"],
    [tr("metaHelo"), meta.helo || "—"],
  ];
  if (meta.egress_ip) rows.push([tr("metaEgress"), meta.egress_ip]);
  rows.push([
    tr("metaRate"),
    tr("metaRateValue", {
      burst: meta.rate?.burst_seconds ?? 30,
      hourly: meta.rate?.hourly ?? 10,
    }),
  ]);
  if (meta.eicar_zip_password) {
    rows.push([tr("metaEicarZipPwd"), meta.eicar_zip_password]);
  }
  if (meta.dkim?.enabled) {
    rows.push([
      tr("metaDkim"),
      `${meta.dkim.selector || "—"}._domainkey.${meta.dkim.domain || "—"}`,
    ]);
  } else {
    rows.push([tr("metaDkim"), tr("dkimOff")]);
  }
  fillDl(dl, rows);

  const aG = el("a", undefined, tr("linkGtube"));
  aG.href = meta.markers?.gtube || "https://spamassassin.apache.org/gtube/";
  aG.target = "_blank";
  aG.rel = "noopener noreferrer";
  const aE = el("a", undefined, tr("linkEicar"));
  aE.href =
    meta.markers?.eicar || "https://www.eicar.org/download-anti-malware-testfile/";
  aE.target = "_blank";
  aE.rel = "noopener noreferrer";
  links.append(aG, document.createTextNode(" · "), aE);
  if (meta.dkim?.enabled && meta.dkim.dns_name && meta.dkim.dns_value) {
    const dkimHint = el("p", "field-hint", tr("dkimDnsHint"));
    links.append(dkimHint);
    const dnsBox = el("pre", "curl-box");
    dnsBox.textContent = `${meta.dkim.dns_name}\n${meta.dkim.dns_value}`;
    links.append(dnsBox);
  }

  curl.hidden = false;
  curl.textContent =
    `${tr("curlTitle")}\n` +
    `curl -sS -X POST https://mailprobe.dmosk.net/api/v1/probe \\\n` +
    `  -H 'Content-Type: application/json' \\\n` +
    `  -d '{"email":"you@company.example","kind":"gtube"}'`;
}

function renderResult(result: ProbeResponse | null): void {
  const panel = byId<HTMLElement>("result-panel");
  const summary = byId<HTMLElement>("result-summary");
  const hint = byId<HTMLElement>("smtp-hint");
  const meta = byId<HTMLDListElement>("result-meta");
  const actions = byId<HTMLElement>("result-actions");
  const logTitle = byId<HTMLElement>("smtp-log-title");
  const log = byId<HTMLPreElement>("smtp-log");
  if (!result) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  summary.className = `result-summary is-${result.status}`;
  summary.textContent = statusLabel(result.status);

  const hintText = smtpHint(result.smtp_code);
  hint.hidden = !hintText;
  hint.textContent = hintText;

  const rows: Array<[string, string]> = [];
  rows.push([tr("metaKind"), kindLabel(result.kind)]);
  rows.push([tr("metaEmail"), result.email]);
  if (result.mail_from) rows.push([tr("metaFrom"), result.mail_from]);
  if (result.helo) rows.push([tr("metaHelo"), result.helo]);
  if (result.egress_ip) rows.push([tr("metaEgress"), result.egress_ip]);
  if (result.domain) rows.push([tr("metaDomain"), result.domain]);
  if (result.mx_list?.length) {
    rows.push([
      tr("metaMxList"),
      result.mx_list.map((m) => `${m.pref} ${m.host}`).join(", "),
    ]);
  }
  if (result.mx) rows.push([tr("metaMx"), result.mx]);
  if (result.mx_ip) rows.push([tr("metaMxIp"), result.mx_ip]);
  if (typeof result.starttls === "boolean") {
    rows.push([tr("metaStarttls"), result.starttls ? tr("yes") : tr("no")]);
  }
  if (typeof result.dkim_signed === "boolean") {
    rows.push([tr("metaDkimSigned"), result.dkim_signed ? tr("yes") : tr("no")]);
  }
  if (result.tls_version) rows.push([tr("metaTlsVersion"), result.tls_version]);
  if (result.tls_cert) {
    const parts = [
      result.tls_cert.subject || "—",
      result.tls_cert.hostname_ok ? tr("tlsHostOk") : tr("tlsHostBad"),
      result.tls_cert.expired ? tr("tlsExpired") : tr("tlsNotExpired"),
      result.tls_cert.not_after ? `${tr("tlsNotAfter")} ${result.tls_cert.not_after}` : "",
    ].filter(Boolean);
    rows.push([tr("metaTlsCert"), parts.join(" · ")]);
  }
  if (typeof result.duration_ms === "number") {
    rows.push([tr("metaDuration"), `${result.duration_ms} ms`]);
  }
  if (typeof result.smtp_code === "number" && result.smtp_code > 0) {
    rows.push([
      tr("metaSmtp"),
      `${result.smtp_code}${result.smtp_message ? ` ${result.smtp_message}` : ""}`,
    ]);
  }
  if (result.detail) rows.push([tr("metaDetail"), result.detail]);
  if (result.error) rows.push([tr("metaError"), result.error]);
  fillDl(meta, rows);

  actions.hidden = false;
  const lines = result.smtp_log ?? [];
  if (lines.length) {
    logTitle.hidden = false;
    log.hidden = false;
    log.textContent = lines
      .map((l) => {
        const tag = l.dir === "C" ? "C>" : "S<";
        const code = l.code ? ` ${l.code}` : "";
        return `[${l.ms}ms] ${tag}${code} ${l.text}`;
      })
      .join("\n");
  } else {
    logTitle.hidden = true;
    log.hidden = true;
    log.textContent = "";
  }
}

function applyI18n(): void {
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (!key || !KEY_SET.has(key)) return;
    node.textContent = tr(key as MessageKey);
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-title]").forEach((node) => {
    const key = node.dataset.i18nTitle;
    if (!key || !KEY_SET.has(key)) return;
    const text = tr(key as MessageKey);
    node.setAttribute("title", text);
    node.setAttribute("aria-label", text);
  });
  byId<HTMLElement>("heading").textContent = tr("heading");
  byId<HTMLElement>("lead").textContent = tr("lead");
  const email = byId<HTMLInputElement>("input-email");
  email.placeholder = tr("emailPlaceholder");
  byId<HTMLElement>("app-version").textContent = APP_VERSION;
  document.title = tr("docTitle");
  const sel = byId<HTMLSelectElement>("eicar-format");
  for (const opt of Array.from(sel.options)) {
    const key = opt.dataset.i18n;
    if (key && KEY_SET.has(key)) opt.textContent = tr(key as MessageKey);
  }
  renderTrust(state.meta);
  syncEicarPwdHint();
  if (state.result) renderResult(state.result);
}

function setBusy(busy: boolean, activeKind?: ProbeKind): void {
  state.busy = busy;
  const gtube = byId<HTMLButtonElement>("btn-send-gtube");
  const eicar = byId<HTMLButtonElement>("btn-send-eicar");
  const format = byId<HTMLSelectElement>("eicar-format");
  gtube.disabled = busy;
  eicar.disabled = busy;
  format.disabled = busy;
  const eicarBusy =
    busy &&
    (activeKind === "eicar" ||
      activeKind === "eicar_zip" ||
      activeKind === "eicar_zip_pwd");
  gtube.textContent =
    busy && activeKind === "gtube" ? tr("btnSending") : tr("btnSendGtube");
  eicar.textContent = eicarBusy ? tr("btnSending") : tr("btnSendEicar");
}

async function sendKind(kind: ProbeKind): Promise<void> {
  if (state.busy) return;
  const email = byId<HTMLInputElement>("input-email").value.trim();
  setFormError("");
  if (!email || !email.includes("@")) {
    setFormError(tr("err_invalid_email"));
    return;
  }
  setBusy(true, kind);
  setStatus(tr("statusWorking"));
  try {
    const result = await sendProbe({ email, kind });
    state.result = result;
    renderResult(result);
    if (result.status === "accepted") setStatus(tr("statusOkAccepted"), true);
    else if (result.status === "blocked") setStatus(tr("statusOkBlocked"), true);
    else setStatus(tr("statusOkRejected"));
  } catch (err) {
    state.result = null;
    renderResult(null);
    setFormError(errorMessage(err));
    setStatus("");
  } finally {
    setBusy(false);
  }
}

async function copyJson(): Promise<void> {
  if (!state.result) return;
  try {
    await navigator.clipboard.writeText(JSON.stringify(state.result, null, 2));
    setStatus(tr("copied"));
  } catch {
    setStatus(tr("copyError"), true);
  }
}

function wireUi(): void {
  const email = byId<HTMLInputElement>("input-email");
  const clear = byId<HTMLButtonElement>("clear-email");
  const syncClear = (): void => {
    clear.hidden = email.value.length === 0;
  };
  email.addEventListener("input", syncClear);
  clear.addEventListener("click", () => {
    email.value = "";
    syncClear();
    email.focus();
  });
  syncClear();

  byId<HTMLButtonElement>("btn-send-gtube").addEventListener("click", () => {
    void sendKind("gtube");
  });
  byId<HTMLButtonElement>("btn-send-eicar").addEventListener("click", () => {
    void sendKind(selectedEicarKind());
  });
  byId<HTMLSelectElement>("eicar-format").addEventListener("change", () => {
    syncEicarPwdHint();
  });
  byId<HTMLFormElement>("probe-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    void sendKind("gtube");
  });
  byId<HTMLButtonElement>("btn-copy-json").addEventListener("click", () => {
    void copyJson();
  });

  const lang = document.querySelector("details.lang");
  if (lang) {
    document.addEventListener("click", (ev) => {
      if (!(ev.target instanceof Node) || !lang.contains(ev.target)) lang.removeAttribute("open");
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") lang.removeAttribute("open");
    });
  }
}

async function loadMeta(): Promise<void> {
  try {
    state.meta = await fetchMeta();
    renderTrust(state.meta);
    syncEicarPwdHint();
  } catch {
    state.meta = null;
    renderTrust(null);
    syncEicarPwdHint();
  }
}

function boot(): void {
  state.locale = detectLocale();
  applyI18n();
  wireUi();
  renderResult(null);
  void loadMeta();
  void registerServiceWorker();
}

boot();
