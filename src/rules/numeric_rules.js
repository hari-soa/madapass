import { ATOMIC_NUMBERS } from "../data/elements.js";
import { randomInt, pick } from "../utils/random_utils.js";
import { sumDigits, productRomans, sumAtomicNumbers } from "../utils/text_utils.js";

const ROMAN_FACTORS = [["V", 5], ["VII", 7], ["X", 10], ["XII", 12], ["XV", 15], ["L", 50]];

export function createRomanRule(witness) {
  const [numeral, value] = pick(ROMAN_FACTORS);
  const target = (productRomans(witness) || 1) * value;
  return {
    id: "roman_product",
    description: `The uppercase Roman numerals must multiply to ${target}.`,
    hint: `One way includes the numeral ${numeral}.`,
    sample: numeral,
    status: (text) => `Current product: ${productRomans(text)}`,
    check: (text) => productRomans(text) === target,
  };
}

export function createDigitRule(witness) {
  const extra = randomInt(6, 20);
  const target = sumDigits(witness) + extra;
  const digits = [];
  for (let rest = extra; rest > 0; rest -= 9) digits.push(Math.min(9, rest));
  return {
    id: "digit_sum",
    description: `All the digits must add up to ${target}.`,
    hint: "Digits inside your other answers count too.",
    sample: digits.join("_"),
    status: (text) => `Current sum: ${sumDigits(text)}`,
    check: (text) => sumDigits(text) === target,
  };
}

export function createAtomicRule(witness) {
  const candidates = [...ATOMIC_NUMBERS].filter(([symbol, number]) => number >= 20 && !/[IVXLCDM]/.test(symbol));
  const [symbol, number] = pick(candidates);
  const target = sumAtomicNumbers(witness) + number;
  return {
    id: "atomic_sum",
    description: `The atomic numbers of the element symbols must add up to ${target}.`,
    hint: "Uppercase letters are read as chemical symbols, such as H = 1 or Fe = 26.",
    sample: symbol,
    status: (text) => `Current total: ${sumAtomicNumbers(text)}`,
    check: (text) => sumAtomicNumbers(text) === target,
  };
}

export function createTraitorRule(witness) {
  const free = [..."bcdfgjkpqvwz"].filter((letter) => !witness.toLowerCase().includes(letter));
  if (free.length === 0) return null;
  const letter = pick(free);
  return {
    id: "traitor",
    banned: letter,
    description: `Traitor! The letter "${letter.toUpperCase()}" is now forbidden.`,
    hint: "Check every word you typed, in both cases.",
    sample: "",
    check: (text) => !text.toLowerCase().includes(letter),
  };
}
