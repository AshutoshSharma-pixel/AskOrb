// Transactional email through Brevo's HTTP API. Quietly does nothing until BREVO_API_KEY is set,
// so the site works the same with or without it. Server only.
import { SITE } from "./site";

const FROM = { name: "AskOrb", email: process.env.EMAIL_FROM || "hello@askorbs.com" };

const ENT: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENT[c]);

// Dark, violet and gold, matching the site. Inline styles and tables only, because email clients ignore most CSS.
const SERIF = "'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,serif";
const SANS = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

function layout(title: string, bodyHtml: string, opts: { cta?: { label: string; href: string }; hero?: boolean; preheader?: string } = {}) {
  const { cta, hero, preheader } = opts;
  const button = cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:30px 0 4px"><tr><td bgcolor="#e9cf98" style="border-radius:999px"><a href="${esc(cta.href)}" style="display:inline-block;padding:14px 30px;font-family:${SANS};font-size:15px;font-weight:600;color:#14102a;text-decoration:none;border-radius:999px">${esc(cta.label)}</a></td></tr></table>`
    : "";
  const heroRow = hero
    ? `<tr><td style="padding:0;line-height:0"><img src="${SITE.url}/email/orb.png" width="560" alt="" style="display:block;width:100%;max-width:560px;height:auto;border:0;border-radius:20px 20px 0 0"></td></tr>`
    : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#07060d">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#07060d">${esc(preheader || title)}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#07060d" style="background:#07060d"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" bgcolor="#0d0b18" style="max-width:560px;width:100%;background:#0d0b18;border:1px solid #241f45;border-radius:20px">
<tr><td align="center" style="padding:26px 32px 22px;font-family:${SANS};font-size:12px;letter-spacing:.34em;text-transform:uppercase;color:#e9cf98">&#9790;&nbsp; AskOrb &nbsp;&#9788;</td></tr>
${heroRow}
<tr><td style="padding:34px 36px 8px;font-family:${SERIF}">
<h1 style="margin:0 0 18px;font-size:30px;line-height:1.2;font-weight:normal;color:#f4efe6;letter-spacing:-.01em">${esc(title)}</h1>
<div style="font-size:17px;line-height:1.7;color:#cbc4e3">${bodyHtml}</div>
${button}
</td></tr>
<tr><td style="padding:26px 36px 0"><div style="height:1px;background:#241f45;line-height:1px;font-size:1px">&nbsp;</div></td></tr>
<tr><td style="padding:20px 36px 30px;font-family:${SANS};font-size:12px;line-height:1.7;color:#8f8aa3">
AskOrb readings are for reflection and entertainment and are not scientifically validated.<br>
Questions? Just reply to this email or write to <a href="mailto:${esc(SITE.email)}" style="color:#b9a6ff;text-decoration:none">${esc(SITE.email)}</a>.<br>
<a href="${SITE.url}" style="color:#b9a6ff;text-decoration:none">askorbs.com</a>
</td></tr></table>
</td></tr></table></body></html>`;
}

export async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  const key = process.env.BREVO_API_KEY;
  if (!key || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) return false;
  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ sender: FROM, to: [{ email: to }], replyTo: { email: SITE.email }, subject, htmlContent: html }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error("email failed", r.status, (await r.text()).slice(0, 200));
    return r.ok;
  } catch (e) {
    console.error("email error", e);
    return false;
  }
}

function featureRow(label: string, text: string, href: string) {
  return `<tr><td style="padding:0 0 12px"><a href="${esc(href)}" style="display:block;text-decoration:none;background:#14112a;border:1px solid #2a2450;border-radius:14px;padding:16px 18px"><span style="display:block;font-family:${SANS};font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#e9cf98;margin-bottom:6px">${esc(label)}</span><span style="display:block;font-family:${SERIF};font-size:15px;line-height:1.55;color:#cbc4e3">${esc(text)}</span></a></td></tr>`;
}

export function sendWelcome(to: string, name: string) {
  const first = esc((name || "").split(" ")[0] || "there");
  const body = `<p style="margin:0 0 16px">Hi ${first}, welcome to the orb.</p>
<p style="margin:0 0 22px">This is a quiet corner of the internet for looking inward. Bring a dream, a question or your birth details, and we will read them as a mirror for reflection, never as fate. Three places to begin:</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${featureRow("Dreams", "Describe last night and get a reading that ties the symbols to how it felt.", `${SITE.url}/dream`)}
${featureRow("Tarot", "Draw one card or three, and read them as a story about right now.", `${SITE.url}/tarot`)}
${featureRow("Your birth chart", "Calculated with Swiss Ephemeris, the same engine professional astrologers use.", `${SITE.url}/birth-chart`)}
</table>
<p style="margin:10px 0 0;font-size:15px;color:#a39dbd">Everything you save is kept in your private journal. Take what resonates and leave the rest.</p>`;
  return sendEmail(to, "Welcome to AskOrb", layout("Welcome to the orb", body, { hero: true, cta: { label: "Ask the orb", href: `${SITE.url}/ask` }, preheader: "Dreams, tarot and your birth chart, read as a mirror for reflection." }));
}

export type BundleInfo = { display: string; fullDisplay: string; savePct: number; count: number };

// A crossed-out total next to the bundle price, shown under the report email.
function bundleBlock(b: BundleInfo) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 0"><tr><td bgcolor="#14112a" style="background:#14112a;border:1px solid #4a3f12;border-radius:16px;padding:22px 22px 20px">
<span style="display:block;font-family:${SANS};font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#e9cf98;margin-bottom:8px">Best value &middot; Save ${b.savePct}%</span>
<span style="display:block;font-family:${SERIF};font-size:20px;line-height:1.35;color:#f4efe6;margin-bottom:8px">Get all ${b.count} reports together.</span>
<span style="display:block;font-family:${SERIF};font-size:15px;line-height:1.6;color:#cbc4e3;margin-bottom:14px">Dreams, tarot, your life chart, marriage, past lives, soulmate and compatibility, one payment, no subscription.</span>
<span style="font-family:${SANS};font-size:15px;color:#6b6680;text-decoration:line-through">${esc(b.fullDisplay)}</span>
<span style="font-family:${SERIF};font-size:28px;color:#e9cf98;padding-left:10px">${esc(b.display)}</span>
<span style="display:block;margin-top:16px"><a href="${SITE.url}/reports" style="display:inline-block;padding:11px 22px;font-family:${SANS};font-size:14px;font-weight:600;color:#e9cf98;text-decoration:none;border:1px solid #e9cf98;border-radius:999px">See the bundle</a></span>
</td></tr></table>`;
}

export function sendReportReady(to: string, title: string, bundle?: BundleInfo) {
  const body = `<p style="margin:0 0 16px">Your report has been written and saved:</p>
<p style="margin:0 0 18px;padding:16px 18px;background:#14112a;border:1px solid #2a2450;border-radius:14px;color:#f4efe6;font-size:19px;line-height:1.4">${esc(title)}</p>
<p style="margin:0;font-size:15px;color:#a39dbd">You can read it again any time from My reports while you are signed in.</p>${bundle ? bundleBlock(bundle) : ""}`;
  return sendEmail(to, "Your AskOrb report is ready", layout("Your report is ready", body, { hero: true, cta: { label: "Open my reports", href: `${SITE.url}/my-reports` }, preheader: "Your report is written and saved to your account." }));
}
