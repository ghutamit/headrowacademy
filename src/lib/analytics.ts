/**
 * Analytics event layer. Pushes to window.dataLayer so Google Tag Manager / GA4
 * can be connected later without touching components.
 */
export type AnalyticsEvent =
  | "course_page_view"
  | "booking_cta_click"
  | "plan_select"
  | "course_interest_start"
  | "course_interest_submit"
  | "waitlist_submit"
  | "newsletter_submit"
  | "download_click"
  | "video_play"
  | "resource_engagement"
  | "event_registration"
  | "contact_submit";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
