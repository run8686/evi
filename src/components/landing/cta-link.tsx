"use client";

import type { ReactNode } from "react";

import { track, type AnalyticsEvent } from "@/lib/analytics/events";

/**
 * Early Access link for the v3 landing. Same funnel tracking as TrackedCta,
 * but without the Design.md button styles, so the landing's own pill classes
 * apply unopposed.
 */
export function CtaLink({
  href,
  event,
  location,
  className,
  children,
}: {
  href: string;
  event: AnalyticsEvent;
  /** Only used with the generic early_access_click event. */
  location?: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => void track(event, location ? { location } : undefined)}
    >
      {children}
    </a>
  );
}
