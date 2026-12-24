"use client";
import { useEffect, useState } from "react";

const f = (iso: string, local: boolean) =>
  new Date(iso).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", ...(local ? {} : { timeZone: "UTC" }) }) + (local ? "" : " UTC");

/** Shows UTC in the server HTML and switches to the visitor's own time zone after loading. */
export function LocalTime({ iso }: { iso: string }) {
  const [local, setLocal] = useState(false);
  useEffect(() => setLocal(true), []);
  return <time dateTime={iso}>{f(iso, local)}</time>;
}

type Row = { start: string; end: string; toSign: string };

/** Live void-of-course status, rechecked every 30 seconds so it is never out of date. */
export default function VocNow({ rows, serverNow }: { rows: Row[]; serverNow: number }) {
  const [now, setNow] = useState(serverNow);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  const cur = rows.find((p) => Date.parse(p.start) <= now && now < Date.parse(p.end));
  const next = rows.find((p) => Date.parse(p.start) > now);
  return (
    <>
      <div className="font-display mt-2 text-3xl">{cur ? "Yes, the Moon is void of course" : "No, the Moon is not void of course"}</div>
      <p className="mt-2 text-sm text-[#d8d3e6]">
        {cur ? <>It has been void since <LocalTime iso={cur.start} /> and enters {cur.toSign} on <LocalTime iso={cur.end} />.</>
          : next ? <>The next void period starts on <LocalTime iso={next.start} /> and lasts until <LocalTime iso={next.end} />, when the Moon enters {next.toSign}.</> : null}
      </p>
    </>
  );
}
