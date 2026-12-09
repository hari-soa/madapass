import { ATOMIC_NUMBERS } from "../data/elements.js";

const ROMAN_VALUES = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
const segmenter = new Intl.Segmenter();

export function splitCharacters(text) {
  return Array.from(segmenter.segment(text), (part) => part.segment);
}

export function sumDigits(text) {
  return (text.match(/\d/g) || []).reduce((sum, digit) => sum + Number(digit), 0);
}

function romanValue(numeral) {
  let total = 0;
  let previous = 0;
  for (let i = numeral.length - 1; i >= 0; i--) {
    const value = ROMAN_VALUES[numeral[i]];
    total += value < previous ? -value : value;
    previous = value;
  }
  return total;
}

export function productRomans(text) {
  const numerals = text.match(/[IVXLCDM]+/g);
  if (!numerals) return 0;
  return numerals.map(romanValue).reduce((a, b) => a * b, 1);
}

export function findElements(text) {
  const found = [];
  for (let i = 0; i < text.length; i++) {
    const pair = text.slice(i, i + 2);
    if (ATOMIC_NUMBERS.has(pair) && pair.length === 2) {
      found.push({ symbol: pair, start: i });
      i++;
    } else if (ATOMIC_NUMBERS.has(text[i])) {
      found.push({ symbol: text[i], start: i });
    }
  }
  return found;
}

export function sumAtomicNumbers(text) {
  return findElements(text).reduce((sum, element) => sum + ATOMIC_NUMBERS.get(element.symbol), 0);
}

export function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function includesLeapYear(text) {
  return (text.match(/\d+/g) || []).some((digits) => isLeapYear(Number(digits)));
}

export function countOccurrences(text, part) {
  return text.split(part).length - 1;
}

export function moonPhaseEmoji(date) {
  const cycle = 29.530588853;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const days = (date.getTime() - knownNewMoon) / 86400000;
  const age = ((days % cycle) + cycle) % cycle;
  return MOON_EMOJIS[Math.round((age / cycle) * 8) % 8];
}

export const MOON_EMOJIS = ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"];

export function lettersOnly(text) {
  return text.toLowerCase().replace(/[^a-z]/g, "");
}
