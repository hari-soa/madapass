import { RULES_LIST, RULE_ITEM, RULE_ITEM_PASSED, RULE_ITEM_FAILED, RULE_HEADING, RULE_HEADING_PASSED, RULE_HEADING_FAILED, RULE_BODY, RULE_DESCRIPTION, RULE_NOTE, RULE_LESSON, RULE_EXTRA, HINT_BUTTON, WIDGET_BUTTON } from "../styles.js";
import { createCaptcha } from "../widgets/captcha_widget.js";
import { createColorSwatch } from "../widgets/color_swatch.js";
import { createWordPuzzle } from "../widgets/word_puzzle.js";
import { createChessBoard } from "../widgets/chess_board.js";

const WIDGETS = {
  captcha: (rule, handlers) => createCaptcha(rule.source, handlers.onChange),
  color: (rule) => createColorSwatch(rule.color),
  word: (rule) => createWordPuzzle(rule.answer),
  chess: (rule) => createChessBoard(rule.placement),
};

function element(tag, className, text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function createCard(rule, handlers) {
  const item = element("article", "");
  const heading = element("div", "");
  const body = element("div", RULE_BODY);
  body.appendChild(element("p", RULE_DESCRIPTION, rule.description));

  const extras = element("div", RULE_EXTRA);
  (rule.inserts || []).forEach((symbol) => {
    const button = element("button", WIDGET_BUTTON, symbol);
    button.type = "button";
    button.addEventListener("click", () => handlers.onInsert(symbol));
    extras.appendChild(button);
  });
  if (rule.widget) extras.appendChild(WIDGETS[rule.widget](rule, handlers));
  if (extras.childElementCount > 0) body.appendChild(extras);

  const status = element("p", RULE_NOTE);
  const lesson = element("p", RULE_LESSON, rule.lesson ? `💡 ${rule.lesson}` : "");
  body.append(status, lesson);

  if (rule.hint) {
    const hint = element("button", HINT_BUTTON, "Hint (−100)");
    hint.type = "button";
    hint.addEventListener("click", () => {
      hint.replaceWith(element("p", RULE_NOTE, rule.hint));
      handlers.onHint();
    });
    body.appendChild(hint);
  }

  item.append(heading, body);
  return { item, heading, status, lesson };
}

export function createRulesList(handlers) {
  const list = element("div", RULES_LIST);
  const cards = new Map();

  function update(rules, password) {
    rules.forEach((rule) => {
      if (!cards.has(rule.number)) {
        cards.set(rule.number, createCard(rule, handlers));
        list.appendChild(cards.get(rule.number).item);
      }
      const { item, heading, status, lesson } = cards.get(rule.number);
      item.className = `${RULE_ITEM} ${rule.passed ? RULE_ITEM_PASSED : RULE_ITEM_FAILED}`;
      item.style.order = String((rule.passed ? 1000 : 0) - rule.number);
      heading.className = `${RULE_HEADING} ${rule.passed ? RULE_HEADING_PASSED : RULE_HEADING_FAILED}`;
      heading.textContent = `${rule.passed ? "✓" : "✗"} Rule ${rule.number}`;
      status.textContent = rule.status && !rule.passed ? rule.status(password) : "";
      lesson.hidden = !rule.passed || !rule.lesson;
    });
  }

  return { element: list, update };
}
