import { HEADER_WRAPPER, HEADER_LOGO, HEADER_TEXT, HEADER_TITLE, HEADER_SUBTITLE, HELP_BUTTON } from "../styles.js";

export function renderHeader(onHelp) {
  const element = document.createElement("header");
  element.className = HEADER_WRAPPER;
  element.innerHTML = `
    <div class="${HEADER_LOGO}" aria-hidden="true">🐒</div>
    <div class="${HEADER_TEXT}">
      <h1 class="${HEADER_TITLE}">MadaPass</h1>
      <p class="${HEADER_SUBTITLE}">A journey through Madagascar, one rule at a time</p>
    </div>
  `;
  if (onHelp) {
    const help = document.createElement("button");
    help.type = "button";
    help.className = HELP_BUTTON;
    help.textContent = "?";
    help.setAttribute("aria-label", "Show or hide the rules");
    help.addEventListener("click", onHelp);
    element.appendChild(help);
  }
  return element;
}
