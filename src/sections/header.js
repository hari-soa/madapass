import { HEADER_WRAPPER, HEADER_STAR, HEADER_TITLE } from "../styles.js";

export function renderHeader() {
  const element = document.createElement("header");
  element.className = HEADER_WRAPPER;
  element.innerHTML = `
    <span class="${HEADER_STAR}">★</span>
    <h1 class="${HEADER_TITLE}">The Password Game</h1>
  `;
  return element;
}
