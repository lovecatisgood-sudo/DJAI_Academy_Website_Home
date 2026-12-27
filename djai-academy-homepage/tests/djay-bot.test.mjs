import assert from "node:assert/strict";
import test from "node:test";
import { djayBotHref, djayBotPage } from "../app/lib/djayBot.js";

const bot = "https://djaybot.djai.academy";
const sources = {
  th: {
    home: "/",
    service: "/service/",
    development: "/development/",
    portfolio: "/portfolio/",
    blog: "/blog/superpower-skills-skill-agent-thai/"
  },
  en: {
    home: "/en/",
    service: "/service/en/",
    development: "/development/en/",
    portfolio: "/portfolio/en/",
    blog: "/blog/en/superpower-skills-what-is-skill-for-agents/"
  }
};

for (const [locale, paths] of Object.entries(sources)) {
  test(`only the approved ${locale} routes and lesson get a DJay Bot placement`, () => {
    for (const [route, source] of Object.entries(paths)) {
      const slug = route === "blog" ? source.split("/").at(-2) : undefined;
      assert.deepEqual(djayBotPage(locale, route, slug), { locale, source });
    }
    for (const route of ["blog", "tools", "privacy", "contact", "camPdf", "promo"]) {
      assert.equal(djayBotPage(locale, route), null);
    }
    assert.equal(djayBotPage(locale, "blog", "complete-guide-djai-tools-mcp"), null);
    const other = locale === "en" ? sources.th : sources.en;
    assert.equal(djayBotPage(locale, "blog", other.blog.split("/").at(-2)), null);
  });

  test(`DJay Bot ${locale} trial and public links use the product's distinct URL formats`, () => {
    const prefix = locale === "en" ? "/en" : "";
    assert.equal(djayBotHref(locale, "overview"), bot + (prefix || "/"));
    assert.equal(djayBotHref(locale, "trial"), bot + "/build?lang=" + locale);
    assert.equal(djayBotHref(locale, "examples"), bot + prefix + "/templates");
    assert.equal(djayBotHref(locale, "pricing"), bot + prefix + "/pricing");
    assert.equal(djayBotHref(locale, "website"), bot + prefix + "/guides/connect-website");
    assert.equal(djayBotHref(locale, "mcp"), bot + prefix + "/guides/connect-djay-mcp");
  });
}

test("other Academy locales have no pilot placements", () => {
  for (const locale of ["vi", "zh-CN", "zh-TW", "ja"]) {
    for (const route of Object.keys(sources.en)) {
      assert.equal(djayBotPage(locale, route), null);
    }
  }
});
