import { splitCharacters } from "../utils/text_utils.js";

const FIRE_DELAY = 1500;
const MEAL_DELAY = 20000;
const PROTECTED = ["🥚", "🐔", "🔥"];

export function createHazards(getState, applyPassword) {
  let fireTimer = null;
  let mealTimer = null;

  function burnAt(characters, index) {
    characters[index] = "🔥";
    applyPassword(characters.join(""));
  }

  function spreadFire() {
    const characters = splitCharacters(getState().password);
    const target = characters.findIndex((character, i) => !PROTECTED.includes(character) && (characters[i - 1] === "🔥" || characters[i + 1] === "🔥"));
    if (!characters.includes("🔥")) {
      clearInterval(fireTimer);
    } else if (target !== -1) {
      burnAt(characters, target);
    }
  }

  function startFire() {
    const characters = splitCharacters(getState().password);
    const candidates = characters.map((character, i) => i).filter((i) => !PROTECTED.includes(characters[i]));
    if (candidates.length === 0) return;
    burnAt(characters, candidates[Math.floor(Math.random() * candidates.length)]);
    fireTimer = setInterval(spreadFire, FIRE_DELAY);
  }

  function hatch() {
    applyPassword(getState().password.replace("🥚", "🐔"));
    mealTimer = setInterval(() => {
      const { password, won, lost } = getState();
      if (!won && !lost && password.includes("🐛")) applyPassword(password.replace("🐛", ""));
    }, MEAL_DELAY);
  }

  function stop() {
    clearInterval(fireTimer);
    clearInterval(mealTimer);
  }

  return { startFire, hatch, stop };
}
