import { HEADER_WRAPPER, HEADER_LOGO, HEADER_TITLE, HEADER_SUBTITLE } from "../styles.js";

export function renderHeader() {
  const element = document.createElement("header");
  element.className = HEADER_WRAPPER;
  element.innerHTML = `
    <div class="${HEADER_LOGO}" aria-hidden="true">🐒</div>
    <h1 class="${HEADER_TITLE}">Password Game</h1>
    <p class="${HEADER_SUBTITLE}">A journey through Madagascar, one rule at a time</p>
  `;
  return element;
}
