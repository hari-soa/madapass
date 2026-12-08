import { CAPTCHA_WRAPPER, CAPTCHA_IMAGE, WIDGET_BUTTON } from "../styles.js";

const LETTERS = "abdefghkmnprtwy";

function randomItem(values) {
  return values[Math.floor(Math.random() * values.length)];
}

function createCode() {
  const characters = Array.from({ length: 4 }, () => randomItem(LETTERS));
  characters.splice(Math.floor(Math.random() * 5), 0, randomItem("234"));
  return characters.join("");
}

function drawCode(code) {
  const glyphs = [...code]
    .map((character, i) => {
      const x = 22 + i * 28;
      const angle = Math.floor(Math.random() * 40) - 20;
      return `<text x="${x}" y="34" transform="rotate(${angle} ${x} 26)" font-size="28" font-family="monospace" fill="#292524">${character}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 160 48" width="160" height="48">${glyphs}<path d="M5 30 Q60 5 100 28 T155 18" stroke="#78716c" fill="none" stroke-width="1.5"/></svg>`;
}

export function createCaptcha(onChange) {
  const element = document.createElement("div");
  element.className = CAPTCHA_WRAPPER;
  const image = document.createElement("div");
  image.className = CAPTCHA_IMAGE;
  const button = document.createElement("button");
  button.type = "button";
  button.className = WIDGET_BUTTON;
  button.textContent = "↻";
  button.setAttribute("aria-label", "New captcha");

  let code = "";
  function refresh() {
    code = createCode();
    image.innerHTML = drawCode(code);
  }

  button.addEventListener("click", () => {
    refresh();
    onChange();
  });
  refresh();
  element.append(image, button);
  return { element, getCode: () => code };
}
