"use client";

import { djayBotHref } from "../lib/djayBot";
import { canTrackClick } from "../lib/analyticsConsent";
import { trackSeoEvent } from "../lib/seoAnalytics";

export default function DjayBotLink({ page, to, className, children }) {
  const href = djayBotHref(page.locale, to);

  function trackClick() {
    if (!canTrackClick()) return;
    trackSeoEvent("cta_click", {
      source_path: page.source,
      locale: page.locale,
      cluster: "djay_bot",
      destination_type: to,
      destination_url: href
    });
  }

  return (
    <a className={className} href={href} onClick={trackClick}>
      {children}
    </a>
  );
}
