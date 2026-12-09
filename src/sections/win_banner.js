import { WIN_BANNER, WIN_TITLE, WIN_TEXT, WIN_PASSWORD, PLAY_AGAIN_BUTTON } from "../styles.js";
import { formatTime, readBest } from "../utils/score.js";

export function renderEndBanner(state, onRestart) {
  const banner = document.createElement("div");
  banner.className = WIN_BANNER;
  banner.setAttribute("role", "status");

  const add = (className, text) => {
    const node = document.createElement("div");
    node.className = className;
    node.textContent = text;
    banner.appendChild(node);
  };

  add(WIN_TITLE, state.won ? "Tsara be! You did it!" : "Game over");
  if (state.won) {
    add(WIN_TEXT, `Score ${state.score} · Time ${formatTime(state.seconds)} · Best ${readBest(state.level.id)}`);
    add(WIN_PASSWORD, state.password);
    add(WIN_TEXT, "In real life, use a different password for each account and a password manager.");
  } else {
    add(WIN_TEXT, "You lost your baby lemur.");
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = PLAY_AGAIN_BUTTON;
  button.textContent = "Play again with new rules";
  button.addEventListener("click", onRestart);
  banner.appendChild(button);
  return banner;
}
