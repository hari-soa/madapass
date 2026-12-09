import { randomInt, pick, shuffle } from "../utils/random_utils.js";

const SYMBOL_SET = ["!", "?", "@", "#", "&", "*", "$", "%", "+", "="];

export const BASIC_RULES = [
  () => {
    const size = randomInt(5, 9);
    return { description: `Your password must be at least ${size} characters.`, sample: "tana".repeat(3).slice(0, size), check: (text) => text.length >= size };
  },
  () => {
    const count = randomInt(1, 3);
    return { description: `Your password must include at least ${count} digit${count > 1 ? "s" : ""}.`, sample: "507".slice(0, count), check: (text) => (text.match(/\d/g) || []).length >= count };
  },
  () => {
    const count = randomInt(1, 2);
    return { description: `Your password must include at least ${count} uppercase letter${count > 1 ? "s" : ""}.`, sample: "TN".slice(0, count), check: (text) => (text.match(/[A-Z]/g) || []).length >= count };
  },
  () => {
    const symbols = shuffle(SYMBOL_SET).slice(0, 3);
    return { description: `Your password must include one of these symbols: ${symbols.join(" ")}`, sample: pick(symbols), check: (text) => symbols.some((symbol) => text.includes(symbol)) };
  },
];
