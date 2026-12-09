import { FACT_ROW, FACT_CARD, FACT_ICON, FACT_TEXT, FACT_COLORS } from "../styles.js";
import { FACTS } from "../data/facts.js";
import { shuffle } from "../utils/random_utils.js";

function createCard(fact, color) {
  const card = document.createElement("div");
  card.className = `${FACT_CARD} ${color}`;
  card.innerHTML = `<span class="${FACT_ICON}">${fact.icon}</span><p class="${FACT_TEXT}">${fact.text}</p>`;
  return card;
}

export function createFactRow() {
  const row = document.createElement("div");
  row.className = FACT_ROW;
  shuffle(FACTS)
    .slice(0, 3)
    .forEach((fact, i) => row.appendChild(createCard(fact, FACT_COLORS[i])));
  return row;
}
