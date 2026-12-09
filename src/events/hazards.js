import { splitCharacters } from "../utils/text_utils.js";
import { pick } from "../utils/random_utils.js";

const FIRE_DELAY = 1500;
const MEAL_DELAY = 20000;
const PROTECTED = ["🐒", "🔥"];

export function createHazards(getState, applyPassword) {
  let fireTimer = null;
  let mealTimer = null;
  const burnable = (character) => !PROTECTED.includes(character);

  function burnAt(characters, index) {
    characters[index] = "🔥";
    applyPassword(characters.join(""));
  }

  function spreadFire() {
    if (document.hidden) return;
    const characters = splitCharacters(getState().password);
    if (!characters.includes("🔥")) {
      clearInterval(fireTimer);
      return;
    }
    const target = characters.findIndex((character, i) => burnable(character) && (characters[i - 1] === "🔥" || characters[i + 1] === "🔥"));
    if (target !== -1) burnAt(characters, target);
  }

  function startFire() {
    const characters = splitCharacters(getState().password);
    const candidates = characters.map((_, i) => i).filter((i) => burnable(characters[i]));
    if (candidates.length === 0) return;
    burnAt(characters, pick(candidates));
    fireTimer = setInterval(spreadFire, FIRE_DELAY);
  }

  function startMeals() {
    mealTimer = setInterval(() => {
      if (document.hidden) return;
      const { password } = getState();
      if (password.includes("🍌")) applyPassword(password.replace("🍌", ""));
    }, MEAL_DELAY);
  }

  function stop() {
    clearInterval(fireTimer);
    clearInterval(mealTimer);
  }

  return { startFire, startMeals, stop };
}
