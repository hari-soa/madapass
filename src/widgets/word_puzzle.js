import { SECRET_WORDS } from "../data/puzzles.js";
import { PUZZLE_ROW, PUZZLE_TILE, PUZZLE_TILE_HIT, PUZZLE_TILE_NEAR, PUZZLE_TILE_MISS, PUZZLE_FORM, PUZZLE_INPUT, WIDGET_BUTTON } from "../styles.js";

export function todaysWord(date = new Date()) {
  return SECRET_WORDS[Math.floor(date.getTime() / 86400000) % SECRET_WORDS.length];
}

function scoreGuess(guess, answer) {
  const remaining = [...answer];
  const marks = [...guess].map((letter, i) => {
    if (letter !== answer[i]) return PUZZLE_TILE_MISS;
    remaining[i] = null;
    return PUZZLE_TILE_HIT;
  });
  [...guess].forEach((letter, i) => {
    const at = remaining.indexOf(letter);
    if (marks[i] === PUZZLE_TILE_MISS && at !== -1) {
      marks[i] = PUZZLE_TILE_NEAR;
      remaining[at] = null;
    }
  });
  return marks;
}

export function createWordPuzzle(answer) {
  const element = document.createElement("div");
  const rows = document.createElement("div");
  const form = document.createElement("form");
  form.className = PUZZLE_FORM;
  const input = document.createElement("input");
  input.className = PUZZLE_INPUT;
  input.maxLength = 5;
  input.placeholder = "5 letters";
  input.setAttribute("aria-label", "Your guess");
  const button = document.createElement("button");
  button.className = WIDGET_BUTTON;
  button.textContent = "Guess";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const guess = input.value.trim().toLowerCase();
    if (!/^[a-z]{5}$/.test(guess)) return;
    const marks = scoreGuess(guess, answer);
    const row = document.createElement("div");
    row.className = PUZZLE_ROW;
    [...guess].forEach((letter, i) => {
      const tile = document.createElement("span");
      tile.className = `${PUZZLE_TILE} ${marks[i]}`;
      tile.textContent = letter;
      row.appendChild(tile);
    });
    rows.appendChild(row);
    input.value = "";
  });

  form.append(input, button);
  element.append(rows, form);
  return element;
}
