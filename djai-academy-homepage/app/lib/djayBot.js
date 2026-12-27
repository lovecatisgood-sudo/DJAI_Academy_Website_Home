import { blogPostPath, pathFor } from "./i18n.js";

const skillsArticles = {
  th: "superpower-skills-skill-agent-thai",
  en: "superpower-skills-what-is-skill-for-agents"
};

// The shared header also appears on tools, legal pages and unrelated lessons.
// Pass an explicit page context only where the recommendation belongs.
export function djayBotPage(locale, route, slug) {
  if (locale !== "th" && locale !== "en") return null;
  if (route === "blog") {
    if (slug !== skillsArticles[locale]) return null;
    return { locale, source: blogPostPath(slug, locale) };
  }
  if (!["home", "service", "development", "portfolio"].includes(route)) return null;
  return { locale, source: pathFor(route, locale) };
}

const origin = "https://djaybot.djai.academy";

export function djayBotHref(locale, destination) {
  const base = locale === "th" ? origin : origin + "/en";
  return {
    overview: locale === "th" ? origin + "/" : base,
    trial: origin + "/build?lang=" + locale,
    pricing: base + "/pricing",
    examples: base + "/templates",
    website: base + "/guides/connect-website",
    mcp: base + "/guides/connect-djay-mcp"
  }[destination];
}
