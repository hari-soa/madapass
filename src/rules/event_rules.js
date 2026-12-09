import { countOccurrences } from "../utils/text_utils.js";

const VOWEL = /^[aeiou]$/i;

export const createLemurRule = () => ({
  id: "lemur",
  description: "Meet your baby lemur. Put it in your password and never lose it.",
  inserts: ["🐒"],
  sample: "🐒",
  check: (text) => text.includes("🐒"),
});

export const createFeedRule = () => ({
  id: "feed",
  description: "Your lemur is hungry! Keep at least three bananas. It eats one every 20 seconds.",
  inserts: ["🍌"],
  sample: "🍌🍌🍌",
  check: (text) => countOccurrences(text, "🍌") >= 3,
});

export const createBoldRule = () => ({
  id: "bold_vowels",
  description: "All the vowels must be bold. Select text, then press Bold.",
  sample: "",
  check: (text, bold) => bold.characters.every((character, i) => !VOWEL.test(character) || bold.flags[i]),
});

export const createFireRule = () => ({
  id: "fire",
  description: "Bushfire! Delete every flame before it spreads.",
  lesson: "Bushfires are a real threat to the forests where lemurs live.",
  sample: "",
  check: (text) => !text.includes("🔥"),
});
