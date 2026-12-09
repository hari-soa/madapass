export const LETTER_HINT_COST = 50;
export const ANSWER_HINT_COST = 200;
const STORAGE_PREFIX = "password_game_best_";

export function computeScore(base, seconds, hintCost) {
  return Math.max(0, base - seconds - hintCost);
}

export function readBest(levelId) {
  try {
    return Number(localStorage.getItem(STORAGE_PREFIX + levelId)) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(levelId, score) {
  if (score <= readBest(levelId)) return;
  try {
    localStorage.setItem(STORAGE_PREFIX + levelId, String(score));
  } catch {
    return;
  }
}

export function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
