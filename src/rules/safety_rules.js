import { randomInt } from "../utils/random_utils.js";
import { splitCharacters } from "../utils/text_utils.js";
import { COMMON_PATTERNS } from "../utils/strength.js";

export const SAFETY_RULES = [
  () => ({
    description: `Avoid famous bad passwords: no ${COMMON_PATTERNS.map((word) => `"${word}"`).join(", ")}.`,
    lesson: "Attackers try the most common passwords first.",
    sample: "",
    check: (text) => !COMMON_PATTERNS.some((pattern) => text.toLowerCase().includes(pattern)),
  }),
  () => {
    const size = randomInt(12, 18);
    return {
      description: `Go long: use at least ${size} characters.`,
      lesson: "Each extra character multiplies the number of possibilities.",
      sample: "mora mora ".repeat(2).slice(0, size),
      check: (text) => splitCharacters(text).length >= size,
    };
  },
  () => {
    const count = randomInt(3, 4);
    return {
      description: `Build a passphrase: at least ${count} words separated by spaces.`,
      lesson: "A few unrelated words are long and easier to remember.",
      sample: "soa ny dia lavitra".split(" ").slice(0, count).join(" "),
      check: (text) => text.trim().split(/\s+/).length >= count,
    };
  },
  () => ({
    description: "Do not repeat the same lowercase letter or digit three times in a row.",
    lesson: "Repetitions are among the first patterns that cracking tools test.",
    sample: "",
    check: (text) => !/([a-z0-9])\1\1/.test(text),
  }),
  () => ({
    description: "Hide your age: no year from 1980 to 2009.",
    lesson: "Birth years are easy to find and easy to guess.",
    sample: "",
    check: (text) => !/19[89]\d|200\d/.test(text),
  }),
  () => ({
    description: "Mix lowercase, uppercase, digits and symbols.",
    lesson: "A wider set of characters makes brute force slower.",
    sample: "aZ4!",
    check: (text) => [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9\s]/].every((pattern) => pattern.test(text)),
  }),
];
