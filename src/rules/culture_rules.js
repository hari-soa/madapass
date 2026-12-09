import { ANIMALS, PLACES, CULTURE, VOCABULARY } from "../data/madagascar.js";
import { pick } from "../utils/random_utils.js";
import { lettersOnly } from "../utils/text_utils.js";

function wordRule(word, description, lesson) {
  return {
    description,
    lesson,
    answer: word,
    hint: `It has ${word.length} letters and starts with "${word[0].toUpperCase()}".`,
    sample: word,
    check: (text) => lettersOnly(text).includes(word),
  };
}

const capitalize = (word) => word[0].toUpperCase() + word.slice(1);

export const CULTURE_RULES = [
  () => {
    const { word, english, clue } = pick(ANIMALS);
    return wordRule(word, `Who am I? ${clue} Answer in Malagasy.`, `"${capitalize(word)}" is the Malagasy name of the ${english}.`);
  },
  () => {
    const { word, clue } = pick(PLACES);
    return wordRule(word, `Travel: include the name of ${clue} of Madagascar.`, `${capitalize(word)} is ${clue}.`);
  },
  () => {
    const { word, clue } = pick(CULTURE);
    return wordRule(word, `Culture: include the Malagasy name of ${clue}.`, `${capitalize(word)} is ${clue}.`);
  },
  () => {
    const { english, word } = pick(VOCABULARY);
    return wordRule(word, `Speak Malagasy: include the word for "${english}".`, `"${word}" means "${english}".`);
  },
];
