import { ANIMALS, PLACES, CULTURE } from "../data/madagascar.js";
import { MONTHS, REBUSES, COLORS, CHESS_PUZZLES, SECRET_WORDS } from "../data/puzzles.js";
import { randomInt, pick, shuffle } from "../utils/random_utils.js";
import { lettersOnly, includesLeapYear, findElements, moonPhaseEmoji, MOON_EMOJIS } from "../utils/text_utils.js";

const ISLAND_WORDS = [...ANIMALS, ...PLACES, ...CULTURE].map((entry) => entry.word);
const CAPTCHA_LETTERS = "abdefghkmnprtwy";

const firstLetterHint = (word) => `It has ${word.length} letters and starts with "${word[0]}".`;

function hiddenWord(word, description) {
  return { description, hint: firstLetterHint(word), answer: word, sample: word, check: (text) => lettersOnly(text).includes(word) };
}

function shiftWord(word, shift) {
  return word.replace(/[a-z]/g, (letter) => String.fromCharCode(((letter.charCodeAt(0) - 97 + shift) % 26) + 97));
}

function createCaptchaRule() {
  const digit = String(randomInt(2, 4));
  const position = randomInt(0, 4);
  const rule = { widget: "captcha", description: "Include this CAPTCHA." };
  let forbidden = "";
  rule.refresh = (banned = forbidden) => {
    forbidden = banned;
    const letters = [...CAPTCHA_LETTERS].filter((letter) => letter !== forbidden);
    const code = shuffle(letters).slice(0, 4);
    code.splice(position, 0, digit);
    rule.code = code.join("");
    rule.sample = rule.code;
  };
  rule.refresh();
  rule.check = (text) => text.includes(rule.code);
  return rule;
}

export const PUZZLE_RULES = [
  () => {
    const [emojis, word] = pick(REBUSES);
    return hiddenWord(word, `Rebus: which English word is ${emojis}?`);
  },
  () => {
    const word = pick(ISLAND_WORDS);
    const shift = randomInt(1, 5);
    return hiddenWord(word, `Secret code: every letter of "${shiftWord(word, shift)}" was moved ${shift} step${shift > 1 ? "s" : ""} forward in the alphabet. Include the original Malagasy word or place name.`);
  },
  () => {
    const word = pick(ISLAND_WORDS);
    let scrambled = word;
    while (scrambled === word) scrambled = shuffle([...word]).join("");
    return hiddenWord(word, `Unscramble this Malagasy word or place name: "${scrambled}".`);
  },
  () => {
    const word = pick(ISLAND_WORDS);
    const reversed = [...word].reverse().join("");
    return { description: `Mirror: write "${word}" backwards.`, hint: `It starts with "${reversed.slice(0, 2)}".`, answer: reversed, sample: reversed, check: (text) => text.toLowerCase().includes(reversed) };
  },
  () => {
    const [code, name] = pick(COLORS);
    return { ...hiddenWord(name, "Include the English name of this color."), widget: "color", color: code, hint: `Its hex code is ${code} and it starts with "${name[0]}".` };
  },
  () => {
    const a = randomInt(11, 49);
    const b = randomInt(3, 9);
    const result = String(a * b);
    return { description: `Quick math: include the result of ${a} × ${b}.`, hint: `The result ends with ${result.slice(-1)}.`, answer: result, sample: result, check: (text) => text.includes(result) };
  },
  () => ({ description: "Include a month of the year.", hint: "For example, the sixth one.", answer: MONTHS[5], sample: pick(MONTHS), check: (text) => MONTHS.some((month) => text.toLowerCase().includes(month)) }),
  () => ({ description: "Include a leap year.", hint: "Leap years usually divide by 4.", answer: "2024", sample: pick(["2012", "2016", "2024", "2028"]), check: includesLeapYear }),
  () => ({ description: "Include a two-letter symbol from the periodic table.", hint: "Helium is one.", answer: "He", sample: "He", check: (text) => findElements(text).some((element) => element.symbol.length === 2) }),
  () => ({
    description: "Include the current phase of the moon as an emoji.",
    hint: `Today it is ${moonPhaseEmoji(new Date())}.`,
    inserts: MOON_EMOJIS,
    answer: moonPhaseEmoji(new Date()),
    sample: moonPhaseEmoji(new Date()),
    check: (text) => text.includes(moonPhaseEmoji(new Date())),
  }),
  createCaptchaRule,
  () => {
    const word = pick(SECRET_WORDS);
    return { description: "Find the secret word below and include it.", widget: "word", answer: word, hint: firstLetterHint(word), sample: word, check: (text) => text.toLowerCase().includes(word) };
  },
  () => {
    const { placement, answer } = pick(CHESS_PUZZLES);
    return { description: "Include the winning move in algebraic chess notation.", widget: "chess", placement, hint: `Move the piece written "${answer[0]}".`, answer, sample: answer, check: (text) => text.includes(answer) };
  },
];
