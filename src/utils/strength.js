import { splitCharacters } from "./text_utils.js";

export const COMMON_PATTERNS = ["password", "123456", "qwerty", "azerty", "admin", "iloveyou"];

const GUESSES_PER_SECOND = 1e10;
const UNITS = [["century", 3153600000], ["year", 31536000], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];
const LABELS = [[40, "Very weak"], [60, "Weak"], [80, "Fair"], [100, "Strong"], [Infinity, "Very strong"]];

function poolSize(text) {
  const classes = [[/[a-z]/, 26], [/[A-Z]/, 26], [/\d/, 10], [/[^A-Za-z0-9]/, 33]];
  return classes.reduce((size, [pattern, count]) => (pattern.test(text) ? size + count : size), 0);
}

function formatDuration(seconds) {
  if (seconds < 1) return "under a second";
  const [unit, size] = UNITS.find(([, length]) => seconds >= length);
  const amount = Math.floor(seconds / size);
  if (unit === "century" && amount > 1000) return "over 1000 centuries";
  const plural = unit === "century" ? "centuries" : `${unit}s`;
  return `${amount} ${amount === 1 ? unit : plural}`;
}

export function estimateStrength(password) {
  const weakened = COMMON_PATTERNS.reduce((text, pattern) => text.replace(new RegExp(pattern, "gi"), "*"), password);
  const length = splitCharacters(weakened).length;
  const bits = length === 0 ? 0 : length * Math.log2(poolSize(weakened));
  return {
    percent: Math.min(100, Math.round(bits)),
    label: password ? LABELS.find(([limit]) => bits < limit)[1] : "Empty",
    crackTime: formatDuration(2 ** Math.max(0, Math.min(bits, 200) - 1) / GUESSES_PER_SECOND),
  };
}
