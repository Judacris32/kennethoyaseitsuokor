"use client";
import { useEffect, useState } from "react";

export function LocalTime({ tz, label, className }: { tz: string; label: string; className?: string }) {
  const [time, setTime] = useState<string>("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <span className={className}>
      <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-marigold" />
      {label} <span className="tabular-nums">{time}</span>
    </span>
  );
}
