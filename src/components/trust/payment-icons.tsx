"use client";

import { cn } from "@/lib/utils";

export function VisaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 16" className={cn("h-4 w-auto", className)} aria-hidden>
      <path
        fill="currentColor"
        d="M19.5 1.2h-3.2l-2 13.6h3.2l2-13.6zm9.8 8.8c0-3.4-4.7-3.6-4.7-5.1 0-.5.5-1 1.6-1.1.5 0 1.9-.1 3.5.7l.6-2.8c-.9-.3-2-.6-3.4-.6-3.6 0-6.1 1.9-6.1 4.7 0 2 1.8 3.1 3.2 3.8 1.4.7 1.9 1.1 1.9 1.8 0 1-.6 1.4-1.8 1.4-1.5 0-2.4-.4-3.1-.7l-.6 2.9c.8.4 2.2.7 3.7.7 3.8 0 6.3-1.9 6.3-4.8zm9.2 4.8h3l2.5-13.6h-3l-.6 3.4h-3.4l-.6-3.4h-3.1l4.8 13.6zm-14.2-9.6c-1.1 0-2 .6-2.5 1.5l-4.4 12.1h3.3l.6-1.7h4l.4 1.7h3.2L22.5 1.2h-2.9l-.3 1.2zm-1.2 8.5l1.7-4.6.9 4.6h-2.6zM42.2 1.2l-2.5 13.6h3.1l2.5-13.6h-3.1z"
      />
    </svg>
  );
}

export function MastercardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" className={cn("h-4 w-auto", className)} aria-hidden>
      <circle cx="11" cy="10" r="7" fill="currentColor" opacity="0.85" />
      <circle cx="21" cy="10" r="7" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function AmexIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 16" className={cn("h-4 w-auto", className)} aria-hidden>
      <path
        fill="currentColor"
        d="M2 1.2h5.8l1.2 3.1 1.2-3.1H16v13.6h-3.6V6.8l-1.8 4.6h-2.4L6.4 6.8v8h-4.4V1.2zm14.2 0h6.2c3.4 0 5.6 1.8 5.6 4.7 0 2-1.2 3.4-3 4l3.4 4.9h-4l-3-4.4h-1.4v4.4h-3.8V1.2zm3.8 2.6v3.1h2.2c1.1 0 1.7-.5 1.7-1.5s-.6-1.6-1.7-1.6h-2.2zm11.4-2.6h8.4v2.5h-4.6v1.8h4.2v2.4h-4.2v2h4.8v2.5h-8.6V1.2z"
      />
    </svg>
  );
}
