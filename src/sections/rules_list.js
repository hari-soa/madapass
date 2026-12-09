import { RULES_LIST, RULE_ITEM, RULE_ITEM_PASSED, RULE_ITEM_FAILED, RULE_HEADING, RULE_HEADING_PASSED, RULE_HEADING_FAILED, RULE_BODY, RULE_DESCRIPTION, RULE_EXTRA, BADGE, WIDGET_BUTTON } from "../styles.js";

function createCard(rule, onInsert) {
  const item = document.createElement("div");
  const heading = document.createElement("div");
  const body = document.createElement("div");
  body.className = RULE_BODY;
  const description = document.createElement("p");
  description.className = RULE_DESCRIPTION;
  description.textContent = rule.description;
  body.appendChild(description);

  const extras = document.createElement("div");
  extras.className = RULE_EXTRA;
  (rule.badges || []).forEach((name) => {
    const badge = document.createElement("span");
    badge.className = BADGE;
    badge.textContent = name;
    extras.appendChild(badge);
  });
  (rule.inserts || []).forEach((symbol) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = WIDGET_BUTTON;
    button.textContent = symbol;
    button.addEventListener("click", () => onInsert(symbol));
    extras.appendChild(button);
  });
  if (rule.widget) extras.appendChild(rule.widget);
  if (extras.childElementCount > 0) body.appendChild(extras);

  item.append(heading, body);
  return { item, heading };
}

export function createRulesList(onInsert) {
  const element = document.createElement("div");
  element.className = RULES_LIST;
  const cards = new Map();

  function update(rules) {
    rules.forEach((rule) => {
      if (!cards.has(rule.number)) {
        cards.set(rule.number, createCard(rule, onInsert));
        element.appendChild(cards.get(rule.number).item);
      }
      const { item, heading } = cards.get(rule.number);
      item.className = `${RULE_ITEM} ${rule.passed ? RULE_ITEM_PASSED : RULE_ITEM_FAILED}`;
      item.style.order = String((rule.passed ? 1000 : 0) - rule.number);
      heading.className = `${RULE_HEADING} ${rule.passed ? RULE_HEADING_PASSED : RULE_HEADING_FAILED}`;
      heading.textContent = `${rule.passed ? "✓" : "✗"} Rule ${rule.number}`;
    });
  }

  function reset() {
    cards.clear();
    element.replaceChildren();
  }

  return { element, update, reset };
}
