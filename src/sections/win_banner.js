import { WIN_BANNER, WIN_TITLE, WIN_TEXT, WIN_PASSWORD, PLAY_AGAIN_BUTTON } from "../styles.js";

export function renderEndBanner({ won, password }, onRestart) {
  const banner = document.createElement("div");
  banner.className = WIN_BANNER;

  const title = document.createElement("div");
  title.className = WIN_TITLE;
  title.textContent = won ? "You did it!" : "Game over";
  const text = document.createElement("div");
  text.className = WIN_TEXT;
  text.textContent = won ? "Your password satisfies every rule." : "You lost your egg.";
  banner.append(title, text);

  if (won) {
    const result = document.createElement("div");
    result.className = WIN_PASSWORD;
    result.textContent = password;
    banner.appendChild(result);
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = PLAY_AGAIN_BUTTON;
  button.textContent = "Play again";
  button.addEventListener("click", onRestart);
  banner.appendChild(button);
  return banner;
}
