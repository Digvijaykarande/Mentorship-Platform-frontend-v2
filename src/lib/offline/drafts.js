/**
 * Unsent form drafts, saved on this device so a refresh, crash or lost connection does not lose typing.
 * Text only (files cannot be kept). One draft per person per form; they expire after a week.
 */
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const keyOf = (userId, form) => `loyanox:draft:${userId}:${form}`;

export function loadDraft(userId, form) {
  if (!userId || typeof localStorage === "undefined") return null;
  try {
    const draft = JSON.parse(localStorage.getItem(keyOf(userId, form)) || "null");
    if (!draft || Date.now() - draft.savedAt > WEEK_MS) return null;
    return draft.values ?? null;
  } catch {
    return null;
  }
}

export function saveDraft(userId, form, values) {
  if (!userId || typeof localStorage === "undefined") return;
  try {
    const hasContent = Object.values(values).some((v) => typeof v === "string" && v.trim());
    if (!hasContent) localStorage.removeItem(keyOf(userId, form));
    else localStorage.setItem(keyOf(userId, form), JSON.stringify({ savedAt: Date.now(), values }));
  } catch {
    // storage full or blocked: drafts are a convenience only
  }
}

export function clearDraft(userId, form) {
  if (!userId || typeof localStorage === "undefined") return;
  try {
    localStorage.removeItem(keyOf(userId, form));
  } catch {
    // ignore
  }
}
