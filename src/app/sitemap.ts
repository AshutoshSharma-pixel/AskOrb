import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { POSTS } from "@/lib/blog";
import { ZODIAC } from "@/lib/zodiac";
import { ANGEL_NUMBERS } from "@/lib/angel";
import { KINDS } from "@/lib/reports";
import { GUIDES, guidePath } from "@/lib/guides";
import { TOOL_PATHS } from "@/lib/chartTools";

// Built from the same data that generates the pages, so every new blog post, sign,
// number or report appears here automatically on the next build.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // Real last-edit dates, so Google can see what actually changed. Update the date when a page's content changes.
  const d = (iso: string) => new Date(iso + "T00:00:00Z");
  const TOOLS_UPDATED = d("2026-12-06"); // last change to every calculator page (report cards moved, SEO rewrites)
  const DAILY = new Set(["/todays-sky", "/mercury-retrograde", "/retrograde-calendar", "/moon-phase-calendar", "/void-of-course-moon", "/eclipse-calendar"]);
  const u = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly", lastModified: Date = d("2026-12-04")) => ({
    url: `${SITE.url}${path}`, lastModified, changeFrequency, priority,
  });
  return [
    u("/", 1, "weekly"),
    u("/dream", 0.9, "weekly", d("2026-12-05")),
    u("/tarot", 0.9, "weekly", d("2026-12-05")),
    u("/oracle", 0.8, "daily"),
    u("/astrology", 0.9, "weekly"),
    ...TOOL_PATHS.map((p) => (DAILY.has(p) ? u(p, 0.95, "daily", now) : u(p, 0.95, "monthly", TOOLS_UPDATED))),
    u("/reports", 0.9, "weekly"),
    u("/angel-numbers", 0.8, "weekly"),
    u("/blog", 0.8, "daily"),
    u("/guides", 0.9, "weekly"),
    u("/dreams", 0.9, "weekly"),
    u("/ask", 0.6, "monthly"),
    u("/life-report", 0.6, "monthly", d("2026-12-05")),
    u("/about", 0.4, "yearly"),
    u("/support", 0.4, "yearly"),
    u("/privacy", 0.3, "yearly"),
    u("/terms", 0.3, "yearly"),
    u("/refund", 0.3, "yearly"),
    ...KINDS.map((k) => u(`/reports/${k}`, 0.9, "monthly", d("2026-12-06"))),
    ...ZODIAC.map((z) => u(`/astrology/${z.slug}`, 0.7, "monthly", d("2026-12-19"))),
    ...ANGEL_NUMBERS.map((a) => u(`/angel-numbers/${a.n}`, 0.7, "monthly", d("2026-12-20"))),
    ...GUIDES.map((g) => u(guidePath(g), 0.9, "monthly", new Date(g.updated))),
    ...POSTS.map((p) => u(`/blog/${p.slug}`, 0.8, "monthly", new Date(p.date))),
  ];
}
