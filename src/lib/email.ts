// Transactional email through Brevo's HTTP API. Quietly does nothing until BREVO_API_KEY is set,
// so the site works the same with or without it. Server only.
import { SITE } from "./site";

const FROM = { name: "AskOrb", email: process.env.EMAIL_FROM || "hello@askorbs.com" };

const ENT: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENT[c]);

// Dark and gold, matching the site. Inline styles only, because email clients ignore most CSS.
function layout(title: string, bodyHtml: string, cta?: { label: string; href: string }) {
  const button = cta
    ? `<p style="margin:28px 0 0"><a href="${esc(cta.href)}" style="display:inline-block;background:#e9cf98;color:#14102a;text-decoration:none;font-weight:600;padding:13px 26px;border-radius:999px">${esc(cta.label)}</a></p>`
    : "";
  return `<!doctype html><html><body style="margin:0;background:#07060d;font-family:Georgia,'Times New Roman',serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#07060d"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#100d20;border:1px solid #2a2450;border-radius:20px">
<tr><td style="padding:36px 32px">
<p style="margin:0 0 6px;font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#e9cf98">AskOrb</p>
<h1 style="margin:0 0 18px;font-size:26px;line-height:1.25;color:#f4efe6;font-weight:normal">${esc(title)}</h1>
<div style="font-size:16px;line-height:1.65;color:#cfc8e6">${bodyHtml}${button}</div>
</td></tr>
<tr><td style="padding:0 32px 28px;font-size:12px;line-height:1.6;color:#8b84a8;font-family:Arial,sans-serif">
AskOrb readings are for reflection and entertainment and are not scientifically validated.<br>
Questions? Reply to this email or write to ${esc(SITE.email)}.
</td></tr></table></td></tr></table></body></html>`;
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

export function sendWelcome(to: string, name: string) {
  const first = esc((name || "").split(" ")[0] || "there");
  const body = `<p style="margin:0 0 14px">Hi ${first}, welcome. Your account is ready.</p>
<p style="margin:0 0 14px">Here is where to begin: describe a dream, draw a tarot card, or ask the orb about your birth chart. Anything you save lands in your private journal.</p>
<p style="margin:0">Take what resonates and leave the rest.</p>`;
  return sendEmail(to, "Welcome to AskOrb", layout("Welcome to AskOrb", body, { label: "Open AskOrb", href: SITE.url }));
}

export function sendReportReady(to: string, title: string) {
  const body = `<p style="margin:0 0 14px">Your report is written and saved: <strong style="color:#f4efe6">${esc(title)}</strong>.</p>
<p style="margin:0">You can read it again any time from My reports while you are signed in.</p>`;
  return sendEmail(to, "Your AskOrb report is ready", layout("Your report is ready", body, { label: "Open my reports", href: `${SITE.url}/my-reports` }));
}
