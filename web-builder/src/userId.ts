const STORAGE_KEY = "sitebuilder_user_id";

function randomId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `user_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

/** Single-user local id until real auth is added */
export function getOrCreateUserId(): string {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;
    const id = randomId();
    localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    return "local-dev-user";
  }
}
