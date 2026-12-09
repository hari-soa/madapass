import { RULES_LIST, RULE_ITEM, RULE_ITEM_PASSED, RULE_ITEM_FAILED, RULE_HEADING, RULE_HEADING_PASSED, RULE_HEADING_FAILED, RULE_BODY, RULE_DESCRIPTION, RULE_NOTE, RULE_LESSON, RULE_EXTRA, HINT_ROW, HINT_ICON, HINT_CHOICE, WIDGET_BUTTON } from "../styles.js";
import { createCaptcha } from "../widgets/captcha_widget.js";
import { createColorSwatch } from "../widgets/color_swatch.js";
import { createWordPuzzle } from "../widgets/word_puzzle.js";
import { createChessBoard } from "../widgets/chess_board.js";
import { LETTER_HINT_COST, ANSWER_HINT_COST } from "../utils/score.js";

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

function createChoice(label, onPick) {
  const button = element("button", HINT_CHOICE, label);
  button.type = "button";
  button.addEventListener("click", onPick);
  return button;
}

function createHintTool(rule, handlers) {
  const letters = rule.answer ? [...rule.answer] : null;
  const note = element("p", RULE_NOTE);
  const row = element("div", HINT_ROW);
  const choices = element("div", "flex items-center gap-2");
  choices.style.display = "none";
  const icon = element("button", HINT_ICON, "💡");
  icon.type = "button";
  icon.setAttribute("aria-label", "Get a hint");
  icon.setAttribute("aria-expanded", "false");
  row.append(choices, icon);

  let shown = 0;
  const close = () => {
    choices.style.display = "none";
    icon.setAttribute("aria-expanded", "false");
  };
  const finish = () => {
    close();
    icon.style.display = "none";
  };
  const letterChoice = createChoice(`A letter −${LETTER_HINT_COST}`, () => {
    shown += 1;
    note.textContent = letters.map((letter, index) => (index < shown ? letter : "_")).join(" ");
    handlers.onHint(LETTER_HINT_COST);
    if (shown >= letters.length) finish();
  });
  const answerChoice = createChoice(`Full answer −${ANSWER_HINT_COST}`, () => {
    note.textContent = `Answer: ${rule.answer}`;
    handlers.onHint(ANSWER_HINT_COST);
    finish();
  });
  const clueChoice = createChoice(`A clue −${LETTER_HINT_COST}`, () => {
    note.textContent = rule.hint;
    handlers.onHint(LETTER_HINT_COST);
    finish();
  });
  if (letters) choices.append(letterChoice, answerChoice);
  else choices.append(clueChoice);

  icon.addEventListener("click", () => {
    const open = choices.style.display === "none";
    choices.style.display = open ? "flex" : "none";
    icon.setAttribute("aria-expanded", String(open));
  });
  return { note, row };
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

  const hintTool = rule.hint ? createHintTool(rule, handlers) : null;
  if (hintTool) body.append(hintTool.note, hintTool.row);

  item.append(heading, body);
  return { item, heading, status, lesson, hintRow: hintTool && hintTool.row };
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
      const { item, heading, status, lesson, hintRow } = cards.get(rule.number);
      item.className = `${RULE_ITEM} ${rule.passed ? RULE_ITEM_PASSED : RULE_ITEM_FAILED}`;
      item.style.order = String((rule.passed ? 1000 : 0) - rule.number);
      heading.className = `${RULE_HEADING} ${rule.passed ? RULE_HEADING_PASSED : RULE_HEADING_FAILED}`;
      heading.textContent = `${rule.passed ? "✓" : "✗"} Rule ${rule.number}`;
      status.textContent = rule.status && !rule.passed ? rule.status(password) : "";
      lesson.hidden = !rule.passed || !rule.lesson;
      if (hintRow) hintRow.style.display = rule.passed ? "none" : "";
    });
  }

  return { element: list, update };
}
