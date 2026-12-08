import { WIN_BANNER, WIN_TITLE, WIN_TEXT, WIN_PASSWORD } from "../styles.js";

export function renderWinBanner(password) {
  const banner = document.createElement("div");
  banner.className = WIN_BANNER;
  banner.innerHTML = `
    <div class="${WIN_TITLE}">You did it!</div>
    <div class="${WIN_TEXT}">Your password satisfies every rule.</div>
    <div class="${WIN_PASSWORD}">${escapeHtml(password)}</div>
  `;
  return banner;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
