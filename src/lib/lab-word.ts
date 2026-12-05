import { IN_NOTE, NOT_IN_NOTE } from "./constants";

export { IN_NOTE, NOT_IN_NOTE };

/** True when `word` stands alone as letters, ignoring case. */
export function containsWholeWord(note: string, word: string) {
  const clean = word.trim();
  if (!/^[A-Za-z]+$/.test(clean)) return false;
  const pattern = new RegExp(`(?:^|[^A-Za-z])${clean}(?:[^A-Za-z]|$)`, "i");
  return pattern.test(note);
}

export function labWordLine(note: string, expectedWord: string) {
  return containsWholeWord(note, expectedWord) ? IN_NOTE : NOT_IN_NOTE;
}

export function labWordMatched(note: string, expectedWord: string) {
  return containsWholeWord(note, expectedWord);
}
