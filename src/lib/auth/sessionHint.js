/**
 * A copy of the signed-in person's profile (never a token) kept on this device, so after a reload the
 * app can draw the dashboard straight away while the real session is confirmed in the background.
 * Nothing here grants access: every request still needs a fresh token from the httpOnly cookie.
 */
const KEY = "loyanox:session-hint:v1";

export function readSessionHint() {
  if (typeof localStorage === "undefined") return null;
  try {
    const user = JSON.parse(localStorage.getItem(KEY) || "null");
    return user && (user.id || user._id) && user.role ? user : null;
  } catch {
    return null;
  }
}

export function writeSessionHint(user) {
  if (typeof localStorage === "undefined" || !user) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(user));
  } catch {
    // ignore
  }
}

export function clearSessionHint() {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
