import * as en from "./en";
import * as ar from "./ar";

export const content = { en, ar };

// The Arabic site lives under /ar/, the English one at the root.
export function langFromPath(pathname) {
  return /^\/ar(\/|$)/.test(pathname) ? "ar" : "en";
}
