import { CAPTCHA_WRAPPER, CAPTCHA_IMAGE, WIDGET_BUTTON } from "../styles.js";
import { randomInt } from "../utils/random_utils.js";

function drawCode(code) {
  const glyphs = [...code]
    .map((character, i) => {
      const x = 22 + i * 28;
      return `<text x="${x}" y="34" transform="rotate(${randomInt(-20, 20)} ${x} 26)" font-size="28" font-family="monospace" fill="#1d2b24">${character}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 160 48" width="160" height="48">${glyphs}<path d="M5 30 Q60 5 100 28 T155 18" stroke="#b5482f" fill="none" stroke-width="1.5"/></svg>`;
}

export function createCaptcha(rule, onChange) {
  const element = document.createElement("div");
  element.className = CAPTCHA_WRAPPER;
  const image = document.createElement("div");
  image.className = CAPTCHA_IMAGE;
  image.innerHTML = drawCode(rule.code);
  const button = document.createElement("button");
  button.type = "button";
  button.className = WIDGET_BUTTON;
  button.textContent = "↻";
  button.setAttribute("aria-label", "New captcha");
  button.addEventListener("click", () => {
    rule.refresh();
    image.innerHTML = drawCode(rule.code);
    onChange();
  });
  element.append(image, button);
  return element;
}
