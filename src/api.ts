export type ProbeKind = "gtube" | "eicar" | "eicar_zip" | "eicar_zip_pwd";

export type ProbeStatus = "accepted" | "rejected" | "blocked";

export type SMTPLine = {
  dir: "C" | "S" | string;
  text: string;
  ms: number;
  code?: number;
};

export type MXInfo = {
  host: string;
  pref: number;
};

export type TLSCertInfo = {
  subject: string;
  not_after: string;
  hostname_ok: boolean;
  expired: boolean;
};

export type ProbeResponse = {
  status: ProbeStatus;
  kind: ProbeKind;
  email: string;
  domain?: string;
  mx?: string;
  mx_ip?: string;
  smtp_code?: number;
  smtp_message?: string;
  detail?: string;
  error?: string;
  mail_from?: string;
  helo?: string;
  egress_ip?: string;
  starttls?: boolean;
  tls_version?: string;
  tls_cert?: TLSCertInfo;
  dkim_signed?: boolean;
  duration_ms?: number;
  smtp_log?: SMTPLine[];
  mx_list?: MXInfo[];
};

export type DkimMeta = {
  enabled: boolean;
  domain?: string;
  selector?: string;
  dns_name?: string;
  dns_value?: string;
};

export type ProbeMeta = {
  mail_from: string;
  helo: string;
  egress_ip: string;
  rate: { burst_seconds: number; hourly: number; per_kind?: boolean };
  markers: { gtube: string; eicar: string };
  eicar_kinds?: ProbeKind[];
  eicar_zip_password?: string;
  dkim?: DkimMeta;
  notes: { scope: string; auth: string };
};

export type ProbeInput = {
  email: string;
  kind: ProbeKind;
};

export class ApiError extends Error {
  code: string;
  detail?: string;
  retryAfter?: number;

  constructor(code: string, detail?: string, retryAfter?: number) {
    super(code);
    this.name = "ApiError";
    this.code = code;
    if (detail) this.detail = detail;
    if (typeof retryAfter === "number" && retryAfter > 0) this.retryAfter = retryAfter;
  }
}

type FetchFn = typeof fetch;

async function readJson(res: Response): Promise<Record<string, unknown>> {
  try {
    const data: unknown = await res.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function fail(res: Response, data: Record<string, unknown>): ApiError {
  const code = typeof data.error === "string" && data.error ? data.error : `http_${res.status}`;
  const detail = typeof data.detail === "string" ? data.detail : undefined;
  const retry = typeof data.retry_after === "number" ? data.retry_after : undefined;
  return new ApiError(code, detail, retry);
}

export async function fetchMeta(fetchImpl: FetchFn = fetch): Promise<ProbeMeta> {
  let res: Response;
  try {
    res = await fetchImpl("/api/v1/meta", { cache: "no-store" });
  } catch {
    throw new ApiError("network");
  }
  const data = await readJson(res);
  if (!res.ok) throw fail(res, data);
  return data as unknown as ProbeMeta;
}

export async function sendProbe(
  input: ProbeInput,
  fetchImpl: FetchFn = fetch,
): Promise<ProbeResponse> {
  let res: Response;
  try {
    res = await fetchImpl("/api/v1/probe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: input.email, kind: input.kind }),
    });
  } catch {
    throw new ApiError("network");
  }
  const data = await readJson(res);
  if (!res.ok) throw fail(res, data);
  if (typeof data.status !== "string" || typeof data.kind !== "string") {
    throw new ApiError("bad_response");
  }
  return data as unknown as ProbeResponse;
}
