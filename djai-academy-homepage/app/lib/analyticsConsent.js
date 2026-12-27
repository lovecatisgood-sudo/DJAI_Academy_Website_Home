export const STORAGE_KEY = "djai_consent_v1";
const STORAGE_VERSION = 1;
const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

export function readStoredConsent(tab = window) {
  try {
    const value = JSON.parse(tab.localStorage.getItem(STORAGE_KEY));
    const age = Date.now() - value?.savedAt;
    if (
      value?.version !== STORAGE_VERSION ||
      typeof value.analytics !== "boolean" ||
      typeof value.advertising !== "boolean" ||
      !Number.isFinite(value.savedAt) ||
      age < 0 || age > MAX_AGE_MS
    ) return null;
    return value;
  } catch {
    return null;
  }
}

export function saveConsent(analytics, tab = window) {
  const choice = { analytics, advertising: false, savedAt: Date.now(), version: STORAGE_VERSION };
  try {
    tab.localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
    return choice;
  } catch {
    // A quota failure can leave an older grant in storage. Never use it.
    try {
      tab.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be disabled entirely. Keep this page opted out.
    }
    return { ...choice, analytics: false };
  }
}

export function removeAnalyticsCookies(doc = document) {
  try {
    const cookieNames = doc.cookie
      .split(";")
      .map((part) => part.split("=")[0].trim())
      .filter((name) => name.startsWith("_ga"));
    for (const name of cookieNames) {
      doc.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      doc.cookie = `${name}=; Max-Age=0; path=/; domain=.djai.academy; SameSite=Lax`;
    }
  } catch {
    // Restricted contexts can deny even reading cookies. Still honor the opt-out.
  }
}

export function canTrackClick(tab = window) {
  // The script may outlive the grant after a history restore or a change in another tab.
  return readStoredConsent(tab)?.analytics === true && Boolean(tab.document.getElementById("djai-google-analytics"));
}
