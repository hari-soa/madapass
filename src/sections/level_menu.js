import { MENU_SECTION, MENU_GRID, MENU_CARD, MENU_ICON, MENU_NAME, MENU_DETAIL, MENU_TEXT, MENU_BEST, MENU_NOTE } from "../styles.js";
import { LEVELS } from "../rules/rule_generator.js";
import { readBest } from "../utils/score.js";
import { GUIDES } from "../data/guides.js";
import { createFactRow } from "./facts_panel.js";

export function renderLevelMenu(onChoose) {
  const element = document.createElement("section");
  element.className = MENU_SECTION;
  const grid = document.createElement("div");
  grid.className = MENU_GRID;

  LEVELS.forEach((level, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = MENU_CARD;
    card.style.animationDelay = `${index * 120}ms`;
    card.innerHTML = `
      <span class="${MENU_ICON}">${level.icon}</span>
      <span class="${MENU_NAME}">${level.name}</span>
      <span class="${MENU_DETAIL}">${level.count} random rules</span>
      <span class="${MENU_TEXT}">${GUIDES[level.id].summary}</span>
      <span class="${MENU_BEST}">Best: ${readBest(level.id)}</span>
    `;
    card.addEventListener("click", () => onChoose(level.id));
    grid.appendChild(card);
  });

  const note = document.createElement("p");
  note.className = MENU_NOTE;
  note.textContent = "This is a game: never type a real password here.";
  element.append(grid, createFactRow(), note);
  return element;
}
