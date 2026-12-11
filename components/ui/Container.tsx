import type { ReactNode } from "react";
import { cn } from "@/lib/motion";

/** Side spacing defined once: 20px phone, 32px tablet, 48px desktop. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}
