"use client";
import { useState } from "react";
import { Icon } from "./Icon";
import { site } from "@/content/site";
import { cn } from "@/lib/motion";

export function CopyEmail({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked: user can still use the mail button */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-500 ease-smooth",
        tone === "dark"
          ? "bg-cream/10 text-cream ring-1 ring-inset ring-cream/25 hover:bg-cream hover:text-ink"
          : "bg-ink/5 text-ink ring-1 ring-inset ring-ink/20 hover:bg-ink hover:text-cream",
        className
      )}
      aria-live="polite"
    >
      <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
