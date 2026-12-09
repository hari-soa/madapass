import { GUIDE_OVERLAY, GUIDE_PANEL, GUIDE_TITLE, GUIDE_CLOSE, GUIDE_LIST, GUIDE_ITEM, GUIDE_NUMBER, GUIDE_START } from "../styles.js";
import { GUIDES } from "../data/guides.js";

export function createGuidePanel(level, onClose) {
  const overlay = document.createElement("div");
  overlay.className = GUIDE_OVERLAY;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "guide-title");

  const panel = document.createElement("section");
  panel.className = GUIDE_PANEL;

  const title = document.createElement("h2");
  title.id = "guide-title";
  title.className = GUIDE_TITLE;
  title.textContent = `📜 How to play · ${level.icon} ${level.name}`;

  const close = document.createElement("button");
  close.type = "button";
  close.className = GUIDE_CLOSE;
  close.textContent = "×";
  close.setAttribute("aria-label", "Close rules");

  const list = document.createElement("ol");
  list.className = GUIDE_LIST;
  GUIDES[level.id].steps.forEach((text, index) => {
    const item = document.createElement("li");
    item.className = GUIDE_ITEM;
    const number = document.createElement("span");
    number.className = GUIDE_NUMBER;
    number.textContent = String(index + 1);
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    item.append(number, paragraph);
    list.appendChild(item);
  });

  const start = document.createElement("button");
  start.type = "button";
  start.className = GUIDE_START;
  start.textContent = "Let's play";

  let isOpen = false;

  function setOpen(open) {
    isOpen = open;
    overlay.style.display = open ? "" : "none";
    document.body.style.overflow = open ? "hidden" : "";
    if (open) close.focus();
    else onClose();
  }

  [close, start].forEach((button) => button.addEventListener("click", () => setOpen(false)));
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) setOpen(false);
  });
  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
    if (event.key === "Tab") {
      event.preventDefault();
      (document.activeElement === close ? start : close).focus();
    }
  });

  panel.append(title, close, list, start);
  overlay.appendChild(panel);
  return {
    element: overlay,
    open: () => setOpen(true),
    toggle: () => setOpen(!isOpen),
    destroy: () => {
      document.body.style.overflow = "";
    },
  };
}
