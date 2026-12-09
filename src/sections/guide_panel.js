import { GUIDE_PANEL, GUIDE_TITLE, GUIDE_CLOSE, GUIDE_LIST, GUIDE_ITEM, GUIDE_NUMBER } from "../styles.js";
import { GUIDES } from "../data/guides.js";

export function createGuidePanel(level) {
  const element = document.createElement("section");
  element.className = GUIDE_PANEL;
  element.setAttribute("aria-label", `How to play ${level.name}`);

  const title = document.createElement("h2");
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

  function setOpen(open) {
    element.hidden = !open;
  }

  close.addEventListener("click", () => setOpen(false));
  element.append(title, close, list);
  return { element, toggle: () => setOpen(element.hidden) };
}
