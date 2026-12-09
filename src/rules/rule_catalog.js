import { MONTHS, SPONSORS, AFFIRMATIONS, COUNTRIES, CHESS_PUZZLES } from "../data/puzzles.js";
import { sumDigits, productRomans, findElements, sumAtomicNumbers, includesLeapYear, countOccurrences, moonPhaseEmoji, MOON_EMOJIS } from "../utils/text_utils.js";
import { createCaptcha } from "../widgets/captcha_widget.js";
import { createWordPuzzle, todaysWord } from "../widgets/word_puzzle.js";
import { createChessBoard } from "../widgets/chess_board.js";

function pick(values) {
  return values[Math.floor(Math.random() * values.length)];
}

const includesAny = (text, words) => words.some((word) => text.toLowerCase().includes(word.toLowerCase()));

export function createRules(onChange) {
  const captcha = createCaptcha(onChange);
  const word = todaysWord();
  const country = pick(COUNTRIES);
  const chess = pick(CHESS_PUZZLES);

  const rules = [
    { description: "Your password must be at least 5 characters.", check: (text) => text.length >= 5 },
    { description: "Your password must include a number.", check: (text) => /\d/.test(text) },
    { description: "Your password must include an uppercase letter.", check: (text) => /[A-Z]/.test(text) },
    { description: "Your password must include a special character.", check: (text) => /[^A-Za-z0-9\s]/.test(text) },
    { id: "digit_sum", description: "The digits in your password must add up to 25.", check: (text) => sumDigits(text) === 25 },
    { description: "Your password must include a month of the year.", check: (text) => includesAny(text, MONTHS) },
    { description: "Your password must include an uppercase Roman numeral.", check: (text) => /[IVXLCDM]/.test(text) },
    { description: "Your password must include one of our sponsors.", badges: SPONSORS, check: (text) => includesAny(text, SPONSORS) },
    { id: "roman_product", description: "The Roman numerals in your password must multiply to 35.", check: (text) => productRomans(text) === 35 },
    { description: "Your password must include this CAPTCHA.", widget: captcha.element, check: (text) => text.includes(captcha.getCode()) },
    { description: "Your password must include the secret word of the day. Find it below.", widget: createWordPuzzle(word), check: (text) => text.toLowerCase().includes(word) },
    { description: "Your password must include a two-letter symbol from the periodic table.", check: (text) => findElements(text).some((element) => element.symbol.length === 2) },
    { description: "Your password must include the current phase of the moon as an emoji.", inserts: MOON_EMOJIS, check: (text) => text.includes(moonPhaseEmoji(new Date())) },
    { description: `Your password must include the name of this country: ${country.clues}`, check: (text) => text.toLowerCase().includes(country.name) },
    { description: "Your password must include a leap year.", check: includesLeapYear },
    { description: "Your password must include the best move in algebraic chess notation.", widget: createChessBoard(chess.placement), check: (text) => text.includes(chess.answer) },
    { id: "egg", description: "This is your egg. Put it in your password and keep it safe.", inserts: ["🥚"], check: (text) => text.includes("🥚") || text.includes("🐔") },
    { id: "atomic_sum", description: "The atomic numbers of the elements in your password must add up to 200.", check: (text) => sumAtomicNumbers(text) === 200 },
    { id: "bold_vowels", description: "All the vowels in your password must be bold.", check: (text, bold) => bold.every((isBold, i) => isBold || !/^[aeiou]$/i.test(bold.characters[i])) },
    { id: "fire", description: "Your password is on fire! Delete every flame.", check: (text) => !text.includes("🔥") },
    { description: "Your password is not strong enough. Add three weightlifters.", inserts: ["🏋️"], check: (text) => countOccurrences(text, "🏋") >= 3 },
    { description: `Your password must include one of these affirmations: ${AFFIRMATIONS.join(", ")}.`, check: (text) => includesAny(text, AFFIRMATIONS) },
    { id: "chicken", description: "Your chick has hatched! Keep at least three caterpillars in your password to feed it.", inserts: ["🐛"], check: (text) => text.includes("🐔") && countOccurrences(text, "🐛") >= 3 },
  ];

  return rules.map((rule, index) => ({ ...rule, number: index + 1, passed: false }));
}
