export const SITE = {
  name: "AskOrb",
  // Set NEXT_PUBLIC_SITE_URL to the live domain (no trailing slash). Used for canonicals, sitemap and structured data.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://askorbs.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@askorbs.com",
  // Bump TERMS_VERSION whenever Terms, Privacy or Refund policy change in a way users must re-accept.
  termsVersion: "2026-12-04",
  updated: "4 December 2026",
};
