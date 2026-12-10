export const courseContactHref = "mailto:contact@djai.academy?subject=AI%20Masterclass%20next%20lesson";

export function recordCourseEnquiry(environment) {
  try {
    const choice = JSON.parse(environment.localStorage.getItem("djai_consent_v1") || "null");
    const age = choice && Date.now() - choice.savedAt;
    if (!choice || choice.version !== 1 || choice.analytics !== true ||
        typeof choice.advertising !== "boolean" || typeof choice.savedAt !== "number" ||
        !Number.isFinite(choice.savedAt) || age < 0 || age > 15552000000 ||
        typeof environment.gtag !== "function") return;
    environment.gtag("event", "enquiry_start", {
      source_path: environment.location.pathname,
      locale: environment.document.documentElement.lang,
      cluster: "course",
      destination_type: "email",
      course_id: "ai-masterclass"
    });
  } catch {
    // Analytics must never prevent the native email enquiry action.
  }
}
