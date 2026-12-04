import Link from "next/link";
import { SITE } from "@/lib/site";

export function Doc({ eyebrow, title, intro, updated = true, children }: { eyebrow: string; title: string; intro?: string; updated?: boolean; children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-[80vh] max-w-3xl px-6 pt-36 pb-20">
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">{title}</h1>
      {updated && <p className="mt-3 text-sm text-[#6b6680]">Last updated {SITE.updated}</p>}
      {intro && <p className="mt-5 max-w-2xl leading-relaxed text-[var(--muted)]">{intro}</p>}
      <div className="mt-10 space-y-10">{children}</div>
      <div className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
        <Link href="/about" className="hover:text-white">About</Link>
        <Link href="/terms" className="hover:text-white">Terms</Link>
        <Link href="/privacy" className="hover:text-white">Privacy</Link>
        <Link href="/refund" className="hover:text-white">Refunds</Link>
        <Link href="/support" className="hover:text-white">Support</Link>
      </div>
    </div>
  );
}

export function S({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-[1.85] text-[#c9c4da]">{children}</div>
    </section>
  );
}

export const UL = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 marker:text-[var(--violet-soft)]">{items.map((i) => <li key={i}>{i}</li>)}</ul>
);

export const Mail = () => <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>;
