import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const COMMON = JSON.parse(fs.readFileSync(path.join(__dirname, "i18n-common.json"), "utf8"));

const LOCALES = [
  "ar","bn","bg","zh","hr","cs","nl","en","et","fi","fr","de","el","he","hi",
  "hu","id","it","ja","jv","ko","mr","no","fa","pl","pt","pa","ro","ru","es",
  "sv","ta","te","tr","uk","vi","tlh",
];

/** @type {Record<string, Record<string, string>>} */
const M = {};

function all(en, ru, extras = {}) {
  const out = {};
  for (const loc of LOCALES) out[loc] = extras[loc] ?? (loc === "en" ? en : loc === "ru" ? ru : en);
  return out;
}

function k(key, en, ru, uk, de, fr, es, zh) {
  M[key] = all(en, ru, { uk, de, fr, es, zh });
}

function common(key) {
  M[key] = Object.fromEntries(LOCALES.map((loc) => [loc, COMMON[key][loc] ?? COMMON[key].en]));
}

common("langSwitch");
k("noscript",
  "Enable JavaScript to send a probe.",
  "Включите JavaScript, чтобы отправить проверку.",
  "Увімкніть JavaScript, щоб надіслати перевірку.",
  "Aktivieren Sie JavaScript, um einen Test zu senden.",
  "Activez JavaScript pour envoyer un test.",
  "Active JavaScript para enviar una prueba.",
  "请启用 JavaScript 以发送检测。");
k("heading",
  "Mail gateway self-test",
  "Проверка почтового шлюза",
  "Перевірка поштового шлюзу",
  "Selbsttest für den Mail-Gateway",
  "Auto-test de la passerelle mail",
  "Autocomprobación de la pasarela de correo",
  "邮件网关自检");
k("lead",
  "Send a harmless industry test marker to a corporate mailbox and see whether the MX accepted it.",
  "Отправьте безопасный тестовый маркер на корпоративный адрес и узнайте, принял ли MX письмо.",
  "Надішліть безпечний тестовий маркер на корпоративну адресу й дізнайтеся, чи прийняв MX лист.",
  "Senden Sie einen harmlosen Industriemarker an ein Firmenpostfach und prüfen Sie, ob der MX ihn annahm.",
  "Envoyez un marqueur de test industriel inoffensif vers une boîte corporate et voyez si le MX l’a accepté.",
  "Envíe un marcador de prueba industrial inofensivo a un buzón corporativo y vea si el MX lo aceptó.",
  "向企业邮箱发送无害的业界测试标记，查看 MX 是否接受。");
k("docTitle",
  "mailprobe — mail gateway self-test",
  "mailprobe — проверка почтового шлюза",
  "mailprobe — перевірка поштового шлюзу",
  "mailprobe — Mail-Gateway-Selbsttest",
  "mailprobe — auto-test de passerelle mail",
  "mailprobe — autocomprobación de pasarela",
  "mailprobe — 邮件网关自检");
M.footVersion = all("mailprobe", "mailprobe");
common("footLocales");
M.footLicense = all("MIT", "MIT");
common("footSource");

k("panelTitle",
  "Gateway self-test and results",
  "Самопроверка шлюза и будущие результаты",
  "Самоперевірка шлюзу та майбутні результати",
  "Gateway-Selbsttest und Ergebnisse",
  "Auto-test de passerelle et résultats",
  "Autocomprobación de pasarela y resultados",
  "网关自检与结果");
k("policyHint",
  "Corporate mailboxes only. Public freemail domains and their MX are rejected before send. Rate limit per probe type (GTUBE and each EICAR format): 1 / 10s, 10 / hour.",
  "Только корпоративные ящики. Публичные freemail и их MX отклоняются до отправки. Лимит на каждый тип (GTUBE и каждый формат EICAR): 1 раз / 10 с, 10 / час.",
  "Лише корпоративні скриньки. Публічні freemail і їх MX відхиляються до відправлення. Ліміт на кожен тип (GTUBE і кожен формат EICAR): 1 / 10 с, 10 / год.",
  "Nur Firmenpostfächer. Öffentliche Freemail-Domains und deren MX werden vor dem Versand abgelehnt. Limit je Testtyp (GTUBE und jedes EICAR-Format): 1 / 10s, 10 / h.",
  "Boîtes corporate uniquement. Freemail public et leurs MX sont refusés avant l’envoi. Limite par type (GTUBE et chaque format EICAR) : 1 / 10s, 10 / h.",
  "Solo buzones corporativos. Freemail público y sus MX se rechazan antes del envío. Límite por tipo (GTUBE y cada formato EICAR): 1 / 10s, 10 / h.",
  "仅企业邮箱。公共免费邮箱及其 MX 在发送前会被拒绝。按检测类型限频（GTUBE 与每种 EICAR 格式）：1 次 / 10 秒，10 次 / 小时。");
k("trustLead",
  "Probes leave from a known From/HELO. The result is SMTP-only (not Inbox/quarantine). Markers are harmless industry standards.",
  "Письма идут с известного From/HELO. Результат — только SMTP (не Inbox/карантин). Маркеры безвредны.",
  "Листи йдуть з відомого From/HELO. Результат — лише SMTP (не Inbox/карантин). Маркери нешкідливі.",
  "Tests kommen von bekanntem From/HELO. Ergebnis nur SMTP (nicht Inbox/Quarantäne). Marker sind harmlos.",
  "Les tests partent d’un From/HELO connus. Résultat SMTP uniquement (pas Inbox/quarantaine). Marqueurs inoffensifs.",
  "Las pruebas salen de un From/HELO conocidos. Resultado solo SMTP (no Inbox/cuarentena). Marcadores inocuos.",
  "检测邮件来自已知 From/HELO。结果仅限 SMTP（非收件箱/隔离）。标记为无害业界标准。");
k("metaFrom", "From", "From", "From", "From", "From", "From", "From");
k("metaHelo", "HELO", "HELO", "HELO", "HELO", "HELO", "HELO", "HELO");
k("metaEgress", "Outbound IP", "Исходящий IP", "Вихідний IP", "Ausgehende IP", "IP sortante", "IP de salida", "出站 IP");
k("metaRate", "Rate limit", "Лимит частоты", "Ліміт частоти", "Ratenlimit", "Limite de débit", "Límite de frecuencia", "频率限制");
k("metaRateValue",
  "{burst}s · {hourly}/hour per type (GTUBE / each EICAR format)",
  "{burst} с · {hourly}/час на каждый тип (GTUBE / каждый формат EICAR)",
  "{burst} с · {hourly}/год на кожен тип (GTUBE / кожен формат EICAR)",
  "{burst}s · {hourly}/h je Typ (GTUBE / jedes EICAR-Format)",
  "{burst}s · {hourly}/h par type (GTUBE / chaque format EICAR)",
  "{burst}s · {hourly}/h por tipo (GTUBE / cada formato EICAR)",
  "{burst} 秒 · {hourly}/小时（GTUBE / 每种 EICAR 格式分别计）");
k("metaEicarZipPwd", "EICAR ZIP password", "Пароль ZIP EICAR", "Пароль ZIP EICAR", "EICAR-ZIP-Passwort", "Mot de passe ZIP EICAR", "Contraseña ZIP EICAR", "EICAR ZIP 密码");
k("metaStarttls", "STARTTLS", "STARTTLS", "STARTTLS", "STARTTLS", "STARTTLS", "STARTTLS", "STARTTLS");
k("metaTlsVersion", "TLS version", "Версия TLS", "Версія TLS", "TLS-Version", "Version TLS", "Versión TLS", "TLS 版本");
k("metaTlsCert", "TLS certificate", "TLS-сертификат", "TLS-сертифікат", "TLS-Zertifikat", "Certificat TLS", "Certificado TLS", "TLS 证书");
k("tlsHostOk", "hostname OK", "имя совпадает", "ім’я збігається", "Hostname OK", "nom d’hôte OK", "hostname OK", "主机名匹配");
k("tlsHostBad", "hostname mismatch", "имя не совпадает", "ім’я не збігається", "Hostname-Mismatch", "nom d’hôte différent", "hostname no coincide", "主机名不匹配");
k("tlsExpired", "expired", "просрочен", "прострочений", "abgelaufen", "expiré", "caducado", "已过期");
k("tlsNotExpired", "not expired", "не просрочен", "не прострочений", "gültig", "non expiré", "no caducado", "未过期");
k("tlsNotAfter", "until", "до", "до", "bis", "jusqu’au", "hasta", "至");
k("metaDuration", "Duration", "Длительность", "Тривалість", "Dauer", "Durée", "Duración", "耗时");
k("metaMxList", "MX list", "Список MX", "Список MX", "MX-Liste", "Liste MX", "Lista MX", "MX 列表");
k("yes", "yes", "да", "так", "ja", "oui", "sí", "是");
k("no", "no", "нет", "ні", "nein", "non", "no", "否");
k("linkGtube", "About GTUBE", "О GTUBE", "Про GTUBE", "Über GTUBE", "À propos de GTUBE", "Sobre GTUBE", "关于 GTUBE");
k("linkEicar", "About EICAR", "О EICAR", "Про EICAR", "Über EICAR", "À propos d’EICAR", "Sobre EICAR", "关于 EICAR");
k("metaDkim", "DKIM", "DKIM", "DKIM", "DKIM", "DKIM", "DKIM", "DKIM");
k("metaDkimSigned", "DKIM signed", "DKIM-подпись", "DKIM-підпис", "DKIM-Signatur", "Signature DKIM", "Firma DKIM", "DKIM 签名");
k("dkimOff", "off (no private key)", "выкл. (нет ключа)", "вимк. (немає ключа)", "aus (kein Schlüssel)", "désactivé (pas de clé)", "desactivado (sin clave)", "关闭（无私钥）");
k("dkimDnsHint",
  "Publish this TXT record so receivers can verify the signature:",
  "Опубликуйте TXT-запись, чтобы получатели могли проверить подпись:",
  "Опублікуйте TXT-запис, щоб отримувачі могли перевірити підпис:",
  "Veröffentlichen Sie diesen TXT-Eintrag, damit Empfänger die Signatur prüfen können:",
  "Publiez cet enregistrement TXT pour que les destinataires puissent vérifier la signature :",
  "Publique este registro TXT para que los destinatarios puedan verificar la firma:",
  "发布此 TXT 记录，以便收件方验证签名：");
k("curlTitle", "API example", "Пример API", "Приклад API", "API-Beispiel", "Exemple d’API", "Ejemplo de API", "API 示例");
k("btnCopyJson", "Copy JSON", "Скопировать JSON", "Скопіювати JSON", "JSON kopieren", "Copier le JSON", "Copiar JSON", "复制 JSON");
k("copied", "Copied.", "Скопировано.", "Скопійовано.", "Kopiert.", "Copié.", "Copiado.", "已复制。");
k("copyError", "Could not copy.", "Не удалось скопировать.", "Не вдалося скопіювати.", "Kopieren fehlgeschlagen.", "Échec de la copie.", "No se pudo copiar.", "无法复制。");
k("smtpLogTitle", "SMTP session", "SMTP-сессия", "SMTP-сесія", "SMTP-Sitzung", "Session SMTP", "Sesión SMTP", "SMTP 会话");
k("hint_250",
  "2xx — MX accepted the message at SMTP. It may still land in quarantine or Junk; mailprobe cannot see the mailbox.",
  "2xx — MX принял письмо на SMTP. Оно всё ещё может уйти в карантин или «Спам»; mailprobe ящик не видит.",
  "2xx — MX прийняв лист на SMTP. Він усе ще може потрапити в карантин чи «Спам»; mailprobe скриньку не бачить.",
  "2xx — MX hat die Nachricht per SMTP akzeptiert. Sie kann trotzdem in Quarantäne/Junk landen; mailprobe sieht das Postfach nicht.",
  "2xx — le MX a accepté le message en SMTP. Il peut encore aller en quarantaine/Indésirables ; mailprobe ne voit pas la boîte.",
  "2xx — el MX aceptó el mensaje por SMTP. Aún puede ir a cuarentena/Spam; mailprobe no ve el buzón.",
  "2xx — MX 在 SMTP 层接受了邮件。仍可能进入隔离区或垃圾箱；mailprobe 看不到邮箱。");
k("hint_421",
  "421 — temporary service issue or greylisting. Retry later; check MX load and reputation.",
  "421 — временный отказ или greylisting. Повторите позже; проверьте нагрузку MX и репутацию.",
  "421 — тимчасова відмова або greylisting. Повторіть пізніше; перевірте навантаження MX і репутацію.",
  "421 — temporärer Fehler oder Greylisting. Später erneut versuchen; MX-Last und Reputation prüfen.",
  "421 — problème temporaire ou greylisting. Réessayez plus tard ; charge MX et réputation.",
  "421 — problema temporal o greylisting. Reintente después; carga MX y reputación.",
  "421 — 临时问题或灰名单。稍后重试；检查 MX 负载与信誉。");
k("hint_450",
  "450 — mailbox unavailable temporarily. Often greylisting or storage pressure.",
  "450 — ящик временно недоступен. Часто greylisting или нехватка места.",
  "450 — скринька тимчасово недоступна. Часто greylisting або брак місця.",
  "450 — Postfach vorübergehend nicht verfügbar. Oft Greylisting oder Speicherdruck.",
  "450 — boîte temporairement indisponible. Souvent greylisting ou pression disque.",
  "450 — buzón temporalmente no disponible. A menudo greylisting o falta de espacio.",
  "450 — 邮箱暂时不可用。常见于灰名单或存储压力。");
k("hint_550",
  "550 — permanent reject (policy, unknown user, or content filter). Check gateway logs for the exact rule.",
  "550 — окончательный отказ (политика, нет пользователя или контент-фильтр). Смотрите точное правило в логах шлюза.",
  "550 — остаточна відмова (політика, немає користувача або контент-фільтр). Дивіться точне правило в логах шлюзу.",
  "550 — endgültige Ablehnung (Policy, unbekannter User oder Content-Filter). Genaues Regelwerk in den Gateway-Logs prüfen.",
  "550 — rejet définitif (politique, utilisateur inconnu ou filtre de contenu). Voir la règle exacte dans les logs.",
  "550 — rechazo definitivo (política, usuario desconocido o filtro). Revise la regla exacta en los logs.",
  "550 — 永久拒绝（策略、未知用户或内容过滤）。请在网关日志中查看具体规则。");
k("hint_554",
  "554 — transaction failed / blocked as spam or malware. Typical for GTUBE/EICAR hits if the gateway works.",
  "554 — транзакция отклонена / похоже на spam или malware. Типично при срабатывании GTUBE/EICAR, если шлюз работает.",
  "554 — транзакцію відхилено / схоже на spam або malware. Типово при спрацьовуванні GTUBE/EICAR, якщо шлюз працює.",
  "554 — Transaktion fehlgeschlagen / als Spam oder Malware blockiert. Typisch bei GTUBE/EICAR, wenn das Gateway greift.",
  "554 — transaction échouée / bloquée comme spam ou malware. Typique pour GTUBE/EICAR si la passerelle fonctionne.",
  "554 — transacción fallida / bloqueada como spam o malware. Típico de GTUBE/EICAR si la pasarela funciona.",
  "554 — 事务失败 / 被当作垃圾或恶意软件拦截。若网关正常，GTUBE/EICAR 常见此码。");
k("hint_other",
  "SMTP code {code}. Use the session log below and your gateway logs to see which policy fired.",
  "Код SMTP {code}. Смотрите лог сессии ниже и логи шлюза — какое правило сработало.",
  "Код SMTP {code}. Дивіться лог сесії нижче і логи шлюзу — яке правило спрацювало.",
  "SMTP-Code {code}. Session-Log unten und Gateway-Logs prüfen, welche Regel griff.",
  "Code SMTP {code}. Voir le journal ci-dessous et les logs de la passerelle.",
  "Código SMTP {code}. Revise el registro abajo y los logs de la pasarela.",
  "SMTP 代码 {code}。请查看下方会话日志与网关日志，确认触发的策略。");
k("labelEmail", "Corporate email", "Корпоративный email", "Корпоративний email", "Firmen-E-Mail", "E-mail corporate", "Email corporativo", "企业邮箱");
k("emailPlaceholder", "you@company.example", "you@company.example", "you@company.example", "you@company.example", "you@company.example", "you@company.example", "you@company.example");
k("clearField", "Clear", "Очистить", "Очистити", "Leeren", "Effacer", "Borrar", "清除");
k("kindGtube", "GTUBE (antispam)", "GTUBE (антиспам)", "GTUBE (антиспам)", "GTUBE (Antispam)", "GTUBE (antispam)", "GTUBE (antispam)", "GTUBE（反垃圾）");
k("kindEicar", "EICAR (eicar.com)", "EICAR (eicar.com)", "EICAR (eicar.com)", "EICAR (eicar.com)", "EICAR (eicar.com)", "EICAR (eicar.com)", "EICAR (eicar.com)");
k("kindEicarZip", "EICAR (ZIP)", "EICAR (ZIP)", "EICAR (ZIP)", "EICAR (ZIP)", "EICAR (ZIP)", "EICAR (ZIP)", "EICAR (ZIP)");
k("kindEicarZipPwd", "EICAR (ZIP + password)", "EICAR (ZIP + пароль)", "EICAR (ZIP + пароль)", "EICAR (ZIP + Passwort)", "EICAR (ZIP + mot de passe)", "EICAR (ZIP + contraseña)", "EICAR (ZIP + 密码)");
k("labelEicarFormat", "EICAR format", "Формат EICAR", "Формат EICAR", "EICAR-Format", "Format EICAR", "Formato EICAR", "EICAR 格式");
k("optEicarRaw", "eicar.com", "eicar.com", "eicar.com", "eicar.com", "eicar.com", "eicar.com", "eicar.com");
k("optEicarZip", "ZIP (no password)", "ZIP (без пароля)", "ZIP (без пароля)", "ZIP (ohne Passwort)", "ZIP (sans mot de passe)", "ZIP (sin contraseña)", "ZIP（无密码）");
k("optEicarZipPwd", "ZIP + password", "ZIP + пароль", "ZIP + пароль", "ZIP + Passwort", "ZIP + mot de passe", "ZIP + contraseña", "ZIP + 密码");
k("eicarPwdHint", "ZIP password: {pwd}", "Пароль для ZIP: {pwd}", "Пароль для ZIP: {pwd}", "ZIP-Passwort: {pwd}", "Mot de passe ZIP : {pwd}", "Contraseña ZIP: {pwd}", "ZIP 密码：{pwd}");
k("btnSendGtube", "Send GTUBE (antispam)", "Отправить GTUBE (антиспам)", "Надіслати GTUBE (антиспам)", "GTUBE senden (Antispam)", "Envoyer GTUBE (antispam)", "Enviar GTUBE (antispam)", "发送 GTUBE（反垃圾）");
k("btnSendEicar", "Send EICAR (antivirus)", "Отправить EICAR (антивирус)", "Надіслати EICAR (антивірус)", "EICAR senden (Antivirus)", "Envoyer EICAR (antivirus)", "Enviar EICAR (antivirus)", "发送 EICAR（杀毒）");
k("btnSending", "Sending…", "Отправка…", "Надсилання…", "Sende…", "Envoi…", "Enviando…", "发送中…");

k("statusWorking", "Sending probe…", "Отправляю проверку…", "Надсилаю перевірку…", "Sende Test…", "Envoi du test…", "Enviando prueba…", "正在发送检测…");
k("statusOkAccepted",
  "MX accepted the probe — filter did not catch it.",
  "MX принял письмо — фильтр тест не поймал.",
  "MX прийняв лист — фільтр тест не спіймав.",
  "MX hat den Test angenommen — Filter hat nicht gegriffen.",
  "Le MX a accepté le test — le filtre ne l’a pas attrapé.",
  "El MX aceptó la prueba — el filtro no la detectó.",
  "MX 已接受检测邮件 — 过滤器未拦截。");
k("statusOkRejected",
  "Success: MX rejected the probe — the gateway caught the test.",
  "Успех: MX отклонил письмо — шлюз поймал тест.",
  "Успіх: MX відхилив лист — шлюз спіймав тест.",
  "Erfolg: MX hat den Test abgelehnt — das Gateway hat gegriffen.",
  "Succès : le MX a rejeté le test — la passerelle l’a détecté.",
  "Éxito: el MX rechazó la prueba — la pasarela la detectó.",
  "成功：MX 已拒绝检测邮件 — 网关已拦截。");
k("statusOkBlocked",
  "Blocked by mailprobe before SMTP — freemail or policy.",
  "Заблокировано mailprobe до SMTP — freemail или политика сервиса.",
  "Заблоковано mailprobe до SMTP — freemail або політика сервісу.",
  "Von mailprobe vor SMTP blockiert — Freemail oder Richtlinie.",
  "Bloqué par mailprobe avant SMTP — freemail ou politique.",
  "Bloqueado por mailprobe antes del SMTP — freemail o política.",
  "mailprobe 在 SMTP 前拦截 — 免费邮箱或服务策略。");
k("statusAccepted",
  "Accepted by MX — filter miss",
  "Принято MX — фильтр не сработал",
  "Прийнято MX — фільтр не спрацював",
  "Vom MX akzeptiert — Filter hat nicht gegriffen",
  "Accepté par le MX — filtre non déclenché",
  "Aceptado por el MX — el filtro no actuó",
  "MX 已接受 — 过滤器未生效");
k("statusRejected",
  "Rejected by MX — success, gateway caught the test",
  "Отклонено MX — успех, шлюз поймал тест",
  "Відхилено MX — успіх, шлюз спіймав тест",
  "Vom MX abgelehnt — Erfolg, Gateway hat gegriffen",
  "Rejeté par le MX — succès, la passerelle a détecté",
  "Rechazado por el MX — éxito, la pasarela detectó",
  "MX 已拒绝 — 成功，网关已拦截");
k("statusBlocked",
  "Blocked before send — no SMTP session (freemail domain/MX or mailprobe policy)",
  "Заблокировано до отправки — SMTP не открывался (freemail-домен/MX или политика mailprobe)",
  "Заблоковано до відправлення — SMTP не відкривався (freemail-домен/MX або політика mailprobe)",
  "Vor dem Versand blockiert — keine SMTP-Sitzung (Freemail-Domain/MX oder mailprobe-Richtlinie)",
  "Bloqué avant envoi — pas de session SMTP (domaine/MX freemail ou politique mailprobe)",
  "Bloqueado antes del envío — sin sesión SMTP (dominio/MX freemail o política de mailprobe)",
  "发送前已拦截 — 未打开 SMTP（免费邮箱域名/MX 或 mailprobe 策略）");

k("metaKind", "Kind", "Тип", "Тип", "Typ", "Type", "Tipo", "类型");
k("metaEmail", "Email", "Email", "Email", "E-Mail", "E-mail", "Email", "邮箱");
k("metaDomain", "Domain", "Домен", "Домен", "Domain", "Domaine", "Dominio", "域名");
k("metaMx", "MX", "MX", "MX", "MX", "MX", "MX", "MX");
k("metaMxIp", "MX IP", "IP MX", "IP MX", "MX-IP", "IP MX", "IP MX", "MX IP");
k("metaSmtp", "SMTP", "SMTP", "SMTP", "SMTP", "SMTP", "SMTP", "SMTP");
k("metaDetail", "Detail", "Пояснение", "Пояснення", "Detail", "Détail", "Detalle", "说明");
k("metaError", "Code", "Код", "Код", "Code", "Code", "Código", "代码");

k("err_network", "Network error. Try again.", "Сетевая ошибка. Попробуйте ещё раз.", "Мережева помилка. Спробуйте ще раз.", "Netzwerkfehler. Erneut versuchen.", "Erreur réseau. Réessayez.", "Error de red. Inténtelo de nuevo.", "网络错误，请重试。");
k("err_invalid_body", "Invalid request.", "Некорректный запрос.", "Некоректний запит.", "Ungültige Anfrage.", "Requête invalide.", "Solicitud no válida.", "请求无效。");
k("err_invalid_email", "Enter a valid email address.", "Введите корректный email.", "Введіть коректний email.", "Gültige E-Mail eingeben.", "Saisissez un e-mail valide.", "Introduzca un email válido.", "请输入有效邮箱。");
k("err_freemail_domain", "Public freemail domains are not allowed.", "Публичные freemail-домены запрещены.", "Публічні freemail-домени заборонені.", "Öffentliche Freemail-Domains sind nicht erlaubt.", "Les domaines freemail publics sont interdits.", "Los dominios freemail públicos no están permitidos.", "不允许公共免费邮箱域名。");
k("err_freemail_mx", "This address uses a public freemail MX.", "У адреса MX публичного freemail-провайдера.", "У адреси MX публічного freemail-провайдера.", "Diese Adresse nutzt einen öffentlichen Freemail-MX.", "Cette adresse utilise un MX freemail public.", "Esta dirección usa un MX freemail público.", "该地址使用公共免费邮箱 MX。");
k("err_no_mx", "No usable MX found for this domain.", "Для домена не найден usable MX.", "Для домену не знайдено usable MX.", "Kein nutzbarer MX für diese Domain.", "Aucun MX utilisable pour ce domaine.", "No hay MX usable para este dominio.", "该域名没有可用 MX。");
k("err_mx_unresolvable", "Could not resolve MX host.", "Не удалось резолвить MX-хост.", "Не вдалося резолвнути MX-хост.", "MX-Host nicht auflösbar.", "Impossible de résoudre l’hôte MX.", "No se pudo resolver el host MX.", "无法解析 MX 主机。");
k("err_mx_blocked_ssrf", "MX points to a blocked address range.", "MX указывает в запрещённый диапазон адресов.", "MX вказує в заборонений діапазон адрес.", "MX zeigt auf einen gesperrten Adressbereich.", "Le MX pointe vers une plage d’adresses bloquée.", "El MX apunta a un rango de direcciones bloqueado.", "MX 指向受限地址段。");
k("err_rate_limited", "Too many probes. Wait {sec}s.", "Слишком часто. Подождите {sec} с.", "Занадто часто. Зачекайте {sec} с.", "Zu viele Tests. {sec}s warten.", "Trop de tests. Attendez {sec}s.", "Demasiadas pruebas. Espere {sec}s.", "请求过于频繁，请等待 {sec} 秒。");
k("err_send_failed", "Could not complete the SMTP session.", "Не удалось завершить SMTP-сессию.", "Не вдалося завершити SMTP-сесію.", "SMTP-Sitzung fehlgeschlagen.", "Session SMTP incomplete.", "No se pudo completar la sesión SMTP.", "无法完成 SMTP 会话。");
k("err_dkim_sign_failed", "Could not DKIM-sign the message.", "Не удалось подписать письмо DKIM.", "Не вдалося підписати лист DKIM.", "DKIM-Signierung fehlgeschlagen.", "Échec de la signature DKIM.", "No se pudo firmar DKIM.", "无法进行 DKIM 签名。");
k("err_internal", "Internal error.", "Внутренняя ошибка.", "Внутрішня помилка.", "Interner Fehler.", "Erreur interne.", "Error interno.", "内部错误。");
k("err_bad_response", "Unexpected API response.", "Неожиданный ответ API.", "Неочікувана відповідь API.", "Unerwartete API-Antwort.", "Réponse API inattendue.", "Respuesta de API inesperada.", "意外的 API 响应。");

function buildSeo(loc) {
  const pack = {
    en: {
      title: "mailprobe — mail gateway self-test (GTUBE / EICAR)",
      description: "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
      heading: "Mail gateway self-test",
      leadHtml: "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
      benefitsTitle: "Why use it",
      benefits: [
        "GTUBE body for antispam path checks",
        "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
        "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
        "Freemail domains and freemail MX are refused before send",
      ],
      howTitle: "How it works",
      howSteps: [
        "Enter a corporate email address.",
        "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
        "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
        "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran.",
      ],
      strongTitle: "What this is not",
      strongLead: "mailprobe is a self-test helper for your own mail path.",
      strongTips: [
        "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
        "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
        "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript.",
      ],
      usesTitle: "Typical uses",
      uses: [
        "Smoke-test a new gateway or AV appliance",
        "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
        "Show operators a safe, copyable self-check with SMTP/TLS evidence",
      ],
      faqTitle: "FAQ",
      faq: [
        { q: "What is GTUBE?", a: "A standard harmless string used to test antispam engines. mailprobe puts it in the message body." },
        { q: "What is EICAR?", a: "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)." },
        { q: "Is “Rejected by MX” bad?", a: "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP." },
        { q: "Why are Gmail and Mail.ru blocked?", a: "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only." },
        { q: "Do you see Inbox or quarantine?", a: "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message." },
        { q: "Is the probe DKIM-signed?", a: "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed." },
        { q: "Do you store my address?", a: "No product history of probes is kept; only short-lived request handling and rate limits." },
      ],
      appName: "mailprobe",
      tipsLabel: "Notes",
    },
    ru: {
      title: "mailprobe — проверка почтового шлюза (GTUBE / EICAR)",
      description: "Отправьте безопасный маркер GTUBE или EICAR на корпоративный ящик и узнайте, принял ли MX письмо. Freemail запрещён.",
      heading: "Проверка почтового шлюза",
      leadHtml: "Проверьте, реагирует ли антиспам или антивирус на индустриальные маркеры — без публичных freemail.",
      benefitsTitle: "Зачем это",
      benefits: [
        "Тело GTUBE для проверки антиспам-пути",
        "EICAR как eicar.com, обычный ZIP или ZIP с паролем (пароль публикуется)",
        "Итог SMTP + STARTTLS/сертификат; исходящие пробы можно подписывать DKIM",
        "Freemail-домены и их MX отклоняются до отправки",
      ],
      howTitle: "Как это работает",
      howSteps: [
        "Введите корпоративный email.",
        "Выберите GTUBE или формат EICAR (файл / ZIP / ZIP+пароль).",
        "mailprobe смотрит MX, режет freemail и открывает SMTP-сессию (с DKIM, если включён).",
        "Вы видите, принял MX письмо или отклонил его, плюс TLS-детали при STARTTLS.",
      ],
      strongTitle: "Чем это не является",
      strongLead: "mailprobe — помощник для самопроверки вашего почтового контура.",
      strongTips: [
        "Он не отправляет реальный спам и не вредоносный код — только маркеры GTUBE/EICAR.",
        "Он не обходит фильтры и не маскирует отправителя; From/HELO/исходящий IP на странице.",
        "Он не видит Inbox/карантин — только исход SMTP-сессии и её транскрипт.",
      ],
      usesTitle: "Типичные сценарии",
      uses: [
        "Дымовая проверка нового шлюза или AV",
        "Сравнить реакцию AV на raw EICAR, ZIP и ZIP с паролем",
        "Дать операторам безопасный чек с SMTP/TLS-уликами",
      ],
      faqTitle: "FAQ",
      faq: [
        { q: "Что такое GTUBE?", a: "Стандартная безвредная строка для проверки антиспама. mailprobe кладёт её в тело письма." },
        { q: "Что такое EICAR?", a: "Стандартный безвредный тестовый файл для антивирусов. Можно отправить как eicar.com, в ZIP или в ZIP с паролем (пароль: mailprobe)." },
        { q: "«Отклонено MX» — это плохо?", a: "Нет: для этой самопроверки это обычно успех — шлюз поймал маркер. «Принято MX» значит, что на SMTP фильтр не отклонил письмо." },
        { q: "Почему нельзя Gmail и Mail.ru?", a: "Публичные freemail и их MX вне области. Инструмент только для дымовой проверки корпоративных шлюзов." },
        { q: "Видите ли вы Inbox или карантин?", a: "Нет. mailprobe показывает только исход SMTP-сессии, транскрипт и кратко TLS — не то, что было после приёма MX." },
        { q: "Письмо подписывается DKIM?", a: "Если на сервисе включён DKIM, каждая исходящая проба подписывается. В результате видно, была ли подпись." },
        { q: "Храните ли вы адрес?", a: "Истории проверок как продукта нет — только краткая обработка запроса и лимиты частоты." },
      ],
      appName: "mailprobe",
      tipsLabel: "Заметки",
    },
  };
  const base = pack[loc] ?? pack.en;
  if (loc === "uk" || loc === "de" || loc === "fr" || loc === "es" || loc === "zh") {
    return { ...pack.en, ...((({
      uk: {
        title: "mailprobe — перевірка поштового шлюзу (GTUBE / EICAR)",
        description: "Надішліть безпечний маркер GTUBE або EICAR на корпоративну скриньку й дізнайтеся, чи прийняв MX лист. Freemail заборонено.",
        heading: "Перевірка поштового шлюзу",
        leadHtml: "Перевірте, чи реагує антиспам або антивірус на індустріальні маркери — без публічних freemail.",
        appName: "mailprobe",
        tipsLabel: "Нотатки",
      },
      de: {
        title: "mailprobe — Mail-Gateway-Selbsttest (GTUBE / EICAR)",
        description: "Senden Sie einen harmlosen GTUBE- oder EICAR-Test an ein Firmenpostfach und prüfen Sie, ob der MX ihn annahm. Freemail ist gesperrt.",
        heading: "Selbsttest für den Mail-Gateway",
        leadHtml: "Prüfen Sie, ob Antispam oder Antivirus auf Industriemarker reagieren — ohne öffentlichen Freemail.",
        appName: "mailprobe",
        tipsLabel: "Hinweise",
      },
      fr: {
        title: "mailprobe — auto-test de passerelle mail (GTUBE / EICAR)",
        description: "Envoyez un marqueur GTUBE ou EICAR inoffensif vers une boîte corporate et voyez si le MX l’a accepté. Freemail interdit.",
        heading: "Auto-test de la passerelle mail",
        leadHtml: "Vérifiez si l’antispam ou l’antivirus réagit aux marqueurs industriels — sans freemail public.",
        appName: "mailprobe",
        tipsLabel: "Notes",
      },
      es: {
        title: "mailprobe — autocomprobación de pasarela (GTUBE / EICAR)",
        description: "Envíe un marcador GTUBE o EICAR inofensivo a un buzón corporativo y vea si el MX lo aceptó. Freemail bloqueado.",
        heading: "Autocomprobación de la pasarela de correo",
        leadHtml: "Compruebe si el antispam o el antivirus reaccionan a marcadores industriales — sin freemail público.",
        appName: "mailprobe",
        tipsLabel: "Notas",
      },
      zh: {
        title: "mailprobe — 邮件网关自检（GTUBE / EICAR）",
        description: "向企业邮箱发送无害的 GTUBE 或 EICAR 检测，查看 MX 是否接受。禁止免费邮箱。",
        heading: "邮件网关自检",
        leadHtml: "检查反垃圾或杀毒路径是否对业界标准标记做出反应——不使用公共免费邮箱。",
        appName: "mailprobe",
        tipsLabel: "说明",
      },
    })[loc]) ?? {}) };
  }
  return base;
}

const NOT_FOUND = {
  en: ["404 — page not found", "Page not found", "Home"],
  ru: ["404 — страница не найдена", "Страница не найдена", "На главную"],
  uk: ["404 — сторінку не знайдено", "Сторінку не знайдено", "На головну"],
  de: ["404 — Seite nicht gefunden", "Seite nicht gefunden", "Zur Startseite"],
  fr: ["404 — page introuvable", "Page introuvable", "Accueil"],
  es: ["404 — página no encontrada", "Página no encontrada", "Inicio"],
  zh: ["404 — 未找到页面", "未找到页面", "首页"],
  ar: ["404 — الصفحة غير موجودة", "الصفحة غير موجودة", "الرئيسية"],
  bn: ["404 — পৃষ্ঠা পাওয়া যায়নি", "পৃষ্ঠা পাওয়া যায়নি", "হোম"],
  bg: ["404 — страницата не е намерена", "Страницата не е намерена", "Начало"],
  hr: ["404 — stranica nije pronađena", "Stranica nije pronađena", "Početna"],
  cs: ["404 — stránka nenalezena", "Stránka nenalezena", "Domů"],
  nl: ["404 — pagina niet gevonden", "Pagina niet gevonden", "Home"],
  et: ["404 — lehte ei leitud", "Lehte ei leitud", "Avaleht"],
  fi: ["404 — sivua ei löytynyt", "Sivua ei löytynyt", "Etusivu"],
  el: ["404 — η σελίδα δεν βρέθηκε", "Η σελίδα δεν βρέθηκε", "Αρχική"],
  he: ["404 — הדף לא נמצא", "הדף לא נמצא", "דף הבית"],
  hi: ["404 — पृष्ठ नहीं मिला", "पृष्ठ नहीं मिला", "होम"],
  hu: ["404 — az oldal nem található", "Az oldal nem található", "Kezdőlap"],
  id: ["404 — halaman tidak ditemukan", "Halaman tidak ditemukan", "Beranda"],
  it: ["404 — pagina non trovata", "Pagina non trovata", "Home"],
  ja: ["404 — ページが見つかりません", "ページが見つかりません", "ホーム"],
  jv: ["404 — kaca ora ditemokake", "Kaca ora ditemokake", "Ngarep"],
  ko: ["404 — 페이지를 찾을 수 없음", "페이지를 찾을 수 없음", "홈"],
  mr: ["404 — पृष्ठ सापडले नाही", "पृष्ठ सापडले नाही", "मुख्य"],
  no: ["404 — siden ble ikke funnet", "Siden ble ikke funnet", "Hjem"],
  fa: ["404 — صفحه پیدا نشد", "صفحه پیدا نشد", "خانه"],
  pl: ["404 — nie znaleziono strony", "Nie znaleziono strony", "Strona główna"],
  pt: ["404 — página não encontrada", "Página não encontrada", "Início"],
  pa: ["404 — ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ", "ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ", "ਘਰ"],
  ro: ["404 — pagina nu a fost găsită", "Pagina nu a fost găsită", "Acasă"],
  sv: ["404 — sidan hittades inte", "Sidan hittades inte", "Hem"],
  ta: ["404 — பக்கம் காணப்படவில்லை", "பக்கம் காணப்படவில்லை", "முகப்பு"],
  te: ["404 — పేజీ కనబడలేదు", "పేజీ కనబడలేదు", "హోమ్"],
  tr: ["404 — sayfa bulunamadı", "Sayfa bulunamadı", "Ana sayfa"],
  vi: ["404 — không tìm thấy trang", "Không tìm thấy trang", "Trang chủ"],
  tlh: ["404 — jaj vISambe'", "jaj vISambe'", "juH"],
};

const keys = Object.keys(M);
for (const key of keys) {
  for (const loc of LOCALES) {
    if (typeof M[key][loc] !== "string" || M[key][loc] === "") throw new Error(`missing ${key}.${loc}`);
  }
}
for (const loc of LOCALES) {
  if (!NOT_FOUND[loc]) throw new Error(`missing notfound.${loc}`);
}

const q = (s) => JSON.stringify(s);

const keysTs = `export const MESSAGE_KEYS = [\n${keys.map((key) => `  ${q(key)},`).join("\n")}\n] as const;\n\nexport type MessageKey = (typeof MESSAGE_KEYS)[number];\n`;

let messagesTs = `import type { MessageKey } from "./i18n-keys";
import { localeNames, type Locale } from "./site-config";

function pack(
  rows: Record<MessageKey, Partial<Record<Locale, string>> & { en: string }>,
): Record<Locale, Record<MessageKey, string>> {
  const keys = Object.keys(rows) as MessageKey[];
  const out = {} as Record<Locale, Record<MessageKey, string>>;
  for (const key of keys) {
    const byLocale = localeNames(rows[key]);
    for (const locale of Object.keys(byLocale) as Locale[]) {
      if (!out[locale]) out[locale] = {} as Record<MessageKey, string>;
      out[locale][key] = byLocale[locale];
    }
  }
  return out;
}

export const UI_MESSAGES = pack({\n`;
for (const key of keys) {
  messagesTs += `  ${q(key)}: {\n`;
  for (const loc of LOCALES) messagesTs += `    ${loc}: ${q(M[key][loc])},\n`;
  messagesTs += `  },\n`;
}
messagesTs += "});\n";

let seoTs = `import type { Locale } from "./site-config";

export type SeoFaq = { q: string; a: string };

export type SeoCopy = {
  title: string;
  description: string;
  heading: string;
  leadHtml: string;
  benefitsTitle: string;
  benefits: string[];
  howTitle: string;
  howSteps: string[];
  strongTitle: string;
  strongLead: string;
  strongTips: string[];
  usesTitle: string;
  uses: string[];
  faqTitle: string;
  faq: SeoFaq[];
  appName: string;
  tipsLabel: string;
};

export const SEO_COPY: Record<Locale, SeoCopy> = {\n`;
for (const loc of LOCALES) seoTs += `  ${loc}: ${JSON.stringify(buildSeo(loc), null, 2).replace(/\n/g, "\n  ")},\n`;
seoTs += "};\n";

let nfTs = `import type { Locale } from "./site-config";

export type NotFoundCopy = { title: string; message: string; home: string };

export const NOT_FOUND_COPY: Record<Locale, NotFoundCopy> = {\n`;
for (const loc of LOCALES) {
  const [title, message, home] = NOT_FOUND[loc];
  nfTs += `  ${loc}: { title: ${q(title)}, message: ${q(message)}, home: ${q(home)} },\n`;
}
nfTs += "};\n";

fs.writeFileSync(path.join(root, "src", "i18n-keys.ts"), keysTs);
fs.writeFileSync(path.join(root, "src", "i18n-messages.ts"), messagesTs);
fs.writeFileSync(path.join(root, "src", "seo-messages.ts"), seoTs);
fs.writeFileSync(path.join(root, "src", "notfound-messages.ts"), nfTs);
console.log("keys", keys.length, "locales", LOCALES.length);
