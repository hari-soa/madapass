import { BACKDROP, BACKDROP_BLOB_FOREST, BACKDROP_BLOB_OCEAN, BACKDROP_BLOB_LATERITE, BACKDROP_TREE_LEFT, BACKDROP_TREE_RIGHT, BACKDROP_ICON } from "../styles.js";

const BAOBAB = `<svg viewBox="0 0 200 240" fill="currentColor" aria-hidden="true">
  <path d="M78 240 C86 190 70 150 74 112 L126 112 C130 150 114 190 122 240 Z"/>
  <path d="M74 118 C50 100 30 96 14 78 C34 80 54 90 76 100 Z"/>
  <path d="M126 118 C150 100 170 96 186 78 C166 80 146 90 124 100 Z"/>
  <path d="M96 112 C92 86 70 70 58 44 C78 56 98 76 100 108 Z"/>
  <path d="M104 112 C108 86 130 70 142 44 C122 56 102 76 100 108 Z"/>
  <ellipse cx="100" cy="50" rx="66" ry="26"/>
</svg>`;

const ICONS = [
  { symbol: "🦎", style: "left: 8%; top: 22%;" },
  { symbol: "🌺", style: "right: 6%; top: 14%; animation-delay: 0.8s;" },
  { symbol: "🐒", style: "left: 3%; top: 58%; animation-delay: 1.4s;" },
  { symbol: "🌴", style: "right: 4%; top: 62%; animation-delay: 2s;" },
];

export function createBackdrop() {
  const element = document.createElement("div");
  element.className = BACKDROP;
  element.setAttribute("aria-hidden", "true");
  element.innerHTML = `
    <div class="${BACKDROP_BLOB_FOREST}"></div>
    <div class="${BACKDROP_BLOB_OCEAN}"></div>
    <div class="${BACKDROP_BLOB_LATERITE}"></div>
    <div class="${BACKDROP_TREE_LEFT}">${BAOBAB}</div>
    <div class="${BACKDROP_TREE_RIGHT}">${BAOBAB}</div>
    ${ICONS.map((icon) => `<span class="${BACKDROP_ICON}" style="${icon.style}">${icon.symbol}</span>`).join("")}
  `;
  return element;
}
