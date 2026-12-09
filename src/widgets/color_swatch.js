import { COLOR_SWATCH } from "../styles.js";

export function createColorSwatch(color) {
  const element = document.createElement("div");
  element.className = COLOR_SWATCH;
  element.style.backgroundColor = color;
  element.setAttribute("role", "img");
  element.setAttribute("aria-label", `Color ${color}`);
  return element;
}
