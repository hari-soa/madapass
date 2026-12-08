import { HEADER_WRAPPER, HEADER_STAR, HEADER_TITLE } from "../styles.js";

export function renderHeader() {
  const el = document.createElement("div");
  el.className = HEADER_WRAPPER;
  el.innerHTML = `
    <span class="${HEADER_STAR}">★</span>
    <span class="${HEADER_TITLE}">The Password Game</span>
  `;
  return el;
}
