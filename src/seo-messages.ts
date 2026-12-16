import type { Locale } from "./site-config";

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

export const SEO_COPY: Record<Locale, SeoCopy> = {
  ar: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  bn: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  bg: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  zh: {
    "title": "mailprobe — 邮件网关自检（GTUBE / EICAR）",
    "description": "向企业邮箱发送无害的 GTUBE 或 EICAR 检测，查看 MX 是否接受。禁止免费邮箱。",
    "heading": "邮件网关自检",
    "leadHtml": "检查反垃圾或杀毒路径是否对业界标准标记做出反应——不使用公共免费邮箱。",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "说明"
  },
  hr: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  cs: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  nl: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  en: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  et: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  fi: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  fr: {
    "title": "mailprobe — auto-test de passerelle mail (GTUBE / EICAR)",
    "description": "Envoyez un marqueur GTUBE ou EICAR inoffensif vers une boîte corporate et voyez si le MX l’a accepté. Freemail interdit.",
    "heading": "Auto-test de la passerelle mail",
    "leadHtml": "Vérifiez si l’antispam ou l’antivirus réagit aux marqueurs industriels — sans freemail public.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  de: {
    "title": "mailprobe — Mail-Gateway-Selbsttest (GTUBE / EICAR)",
    "description": "Senden Sie einen harmlosen GTUBE- oder EICAR-Test an ein Firmenpostfach und prüfen Sie, ob der MX ihn annahm. Freemail ist gesperrt.",
    "heading": "Selbsttest für den Mail-Gateway",
    "leadHtml": "Prüfen Sie, ob Antispam oder Antivirus auf Industriemarker reagieren — ohne öffentlichen Freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Hinweise"
  },
  el: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  he: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  hi: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  hu: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  id: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  it: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  ja: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  jv: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  ko: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  mr: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  no: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  fa: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  pl: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  pt: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  pa: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  ro: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  ru: {
    "title": "mailprobe — проверка почтового шлюза (GTUBE / EICAR)",
    "description": "Отправьте безопасный маркер GTUBE или EICAR на корпоративный ящик и узнайте, принял ли MX письмо. Freemail запрещён.",
    "heading": "Проверка почтового шлюза",
    "leadHtml": "Проверьте, реагирует ли антиспам или антивирус на индустриальные маркеры — без публичных freemail.",
    "benefitsTitle": "Зачем это",
    "benefits": [
      "Тело GTUBE для проверки антиспам-пути",
      "EICAR как eicar.com, обычный ZIP или ZIP с паролем (пароль публикуется)",
      "Итог SMTP + STARTTLS/сертификат; исходящие пробы можно подписывать DKIM",
      "Freemail-домены и их MX отклоняются до отправки"
    ],
    "howTitle": "Как это работает",
    "howSteps": [
      "Введите корпоративный email.",
      "Выберите GTUBE или формат EICAR (файл / ZIP / ZIP+пароль).",
      "mailprobe смотрит MX, режет freemail и открывает SMTP-сессию (с DKIM, если включён).",
      "Вы видите, принял MX письмо или отклонил его, плюс TLS-детали при STARTTLS."
    ],
    "strongTitle": "Чем это не является",
    "strongLead": "mailprobe — помощник для самопроверки вашего почтового контура.",
    "strongTips": [
      "Он не отправляет реальный спам и не вредоносный код — только маркеры GTUBE/EICAR.",
      "Он не обходит фильтры и не маскирует отправителя; From/HELO/исходящий IP на странице.",
      "Он не видит Inbox/карантин — только исход SMTP-сессии и её транскрипт."
    ],
    "usesTitle": "Типичные сценарии",
    "uses": [
      "Дымовая проверка нового шлюза или AV",
      "Сравнить реакцию AV на raw EICAR, ZIP и ZIP с паролем",
      "Дать операторам безопасный чек с SMTP/TLS-уликами"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "Что такое GTUBE?",
        "a": "Стандартная безвредная строка для проверки антиспама. mailprobe кладёт её в тело письма."
      },
      {
        "q": "Что такое EICAR?",
        "a": "Стандартный безвредный тестовый файл для антивирусов. Можно отправить как eicar.com, в ZIP или в ZIP с паролем (пароль: mailprobe)."
      },
      {
        "q": "«Отклонено MX» — это плохо?",
        "a": "Нет: для этой самопроверки это обычно успех — шлюз поймал маркер. «Принято MX» значит, что на SMTP фильтр не отклонил письмо."
      },
      {
        "q": "Почему нельзя Gmail и Mail.ru?",
        "a": "Публичные freemail и их MX вне области. Инструмент только для дымовой проверки корпоративных шлюзов."
      },
      {
        "q": "Видите ли вы Inbox или карантин?",
        "a": "Нет. mailprobe показывает только исход SMTP-сессии, транскрипт и кратко TLS — не то, что было после приёма MX."
      },
      {
        "q": "Письмо подписывается DKIM?",
        "a": "Если на сервисе включён DKIM, каждая исходящая проба подписывается. В результате видно, была ли подпись."
      },
      {
        "q": "Храните ли вы адрес?",
        "a": "Истории проверок как продукта нет — только краткая обработка запроса и лимиты частоты."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Заметки"
  },
  es: {
    "title": "mailprobe — autocomprobación de pasarela (GTUBE / EICAR)",
    "description": "Envíe un marcador GTUBE o EICAR inofensivo a un buzón corporativo y vea si el MX lo aceptó. Freemail bloqueado.",
    "heading": "Autocomprobación de la pasarela de correo",
    "leadHtml": "Compruebe si el antispam o el antivirus reaccionan a marcadores industriales — sin freemail público.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notas"
  },
  sv: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  ta: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  te: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  tr: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  uk: {
    "title": "mailprobe — перевірка поштового шлюзу (GTUBE / EICAR)",
    "description": "Надішліть безпечний маркер GTUBE або EICAR на корпоративну скриньку й дізнайтеся, чи прийняв MX лист. Freemail заборонено.",
    "heading": "Перевірка поштового шлюзу",
    "leadHtml": "Перевірте, чи реагує антиспам або антивірус на індустріальні маркери — без публічних freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Нотатки"
  },
  vi: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
  tlh: {
    "title": "mailprobe — mail gateway self-test (GTUBE / EICAR)",
    "description": "Send a harmless GTUBE or EICAR probe to a corporate mailbox and see if the MX accepted or rejected it. Freemail is blocked.",
    "heading": "Mail gateway self-test",
    "leadHtml": "Check whether your antispam or antivirus path reacts to industry-standard markers — without using public freemail.",
    "benefitsTitle": "Why use it",
    "benefits": [
      "GTUBE body for antispam path checks",
      "EICAR as eicar.com, plain ZIP, or password ZIP (password published)",
      "SMTP accept / reject / blocked, STARTTLS details, optional DKIM on outbound probes",
      "Freemail domains and freemail MX are refused before send"
    ],
    "howTitle": "How it works",
    "howSteps": [
      "Enter a corporate email address.",
      "Choose GTUBE (antispam) or an EICAR format (raw / ZIP / ZIP+password).",
      "mailprobe looks up MX, blocks freemail, then opens an SMTP session (DKIM-signed when enabled).",
      "You see whether the MX accepted or rejected the probe, with TLS details when STARTTLS ran."
    ],
    "strongTitle": "What this is not",
    "strongLead": "mailprobe is a self-test helper for your own mail path.",
    "strongTips": [
      "It does not send real spam or malware — only GTUBE/EICAR industry markers.",
      "It does not bypass filters or hide the sender; From/HELO/outbound IP are shown on the page.",
      "It cannot see Inbox vs Quarantine — only the SMTP session outcome and transcript."
    ],
    "usesTitle": "Typical uses",
    "uses": [
      "Smoke-test a new gateway or AV appliance",
      "Compare how AV reacts to raw EICAR vs ZIP vs password ZIP",
      "Show operators a safe, copyable self-check with SMTP/TLS evidence"
    ],
    "faqTitle": "FAQ",
    "faq": [
      {
        "q": "What is GTUBE?",
        "a": "A standard harmless string used to test antispam engines. mailprobe puts it in the message body."
      },
      {
        "q": "What is EICAR?",
        "a": "A standard harmless antivirus test file. You can send it as eicar.com, inside a ZIP, or inside a password ZIP (password: mailprobe)."
      },
      {
        "q": "Is “Rejected by MX” bad?",
        "a": "No — for this self-test it usually means success: the gateway caught the marker. “Accepted” means the filter did not reject it at SMTP."
      },
      {
        "q": "Why are Gmail and Mail.ru blocked?",
        "a": "Public freemail and their MX are out of scope. The tool is for corporate gateway smoke-tests only."
      },
      {
        "q": "Do you see Inbox or quarantine?",
        "a": "No. mailprobe only shows the SMTP session result, transcript, and TLS summary — not what happened after the MX accepted the message."
      },
      {
        "q": "Is the probe DKIM-signed?",
        "a": "When DKIM is enabled on the service, every outbound probe is signed. The result shows whether the message was signed."
      },
      {
        "q": "Do you store my address?",
        "a": "No product history of probes is kept; only short-lived request handling and rate limits."
      }
    ],
    "appName": "mailprobe",
    "tipsLabel": "Notes"
  },
};
