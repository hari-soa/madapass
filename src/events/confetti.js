import { CONFETTI_LAYER, CONFETTI_PIECE } from "../styles.js";
import { randomInt, pick } from "../utils/random_utils.js";

const PIECES = ["🌿", "🌺", "🍌", "✨", "🐒", "🦎"];

export function launchConfetti() {
  const layer = document.createElement("div");
  layer.className = CONFETTI_LAYER;
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("span");
    piece.className = CONFETTI_PIECE;
    piece.textContent = pick(PIECES);
    piece.style.left = `${randomInt(0, 100)}%`;
    piece.style.animationDelay = `${randomInt(0, 1500)}ms`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 4500);
}
