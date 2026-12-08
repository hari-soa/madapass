import {
  RULES_LIST,
  RULE_ITEM,
  RULE_ITEM_PASSED,
  RULE_ITEM_FAILED,
  RULE_ITEM_LOCKED,
  RULE_ICON,
  RULE_ICON_PASSED,
  RULE_ICON_FAILED,
  RULE_ICON_LOCKED,
  RULE_CONTENT,
  RULE_TITLE,
  RULE_DESCRIPTION,
} from "../styles.js";

export function renderRulesList(state) {
  const list = document.createElement("div");
  list.className = RULES_LIST;
  list.id = "rules-list";

  state.rules.forEach((rule) => {
    const item = document.createElement("div");
    let itemClass = RULE_ITEM;
    let iconClass = RULE_ICON;
    let iconText = "";

    if (!rule.unlocked) {
      itemClass += " " + RULE_ITEM_LOCKED;
      iconClass += " " + RULE_ICON_LOCKED;
      iconText = "🔒";
    } else if (rule.passed) {
      itemClass += " " + RULE_ITEM_PASSED;
      iconClass += " " + RULE_ICON_PASSED;
      iconText = "✓";
    } else {
      itemClass += " " + RULE_ITEM_FAILED;
      iconClass += " " + RULE_ICON_FAILED;
      iconText = "✗";
    }

    item.className = itemClass;

    const icon = document.createElement("div");
    icon.className = iconClass;
    icon.textContent = iconText;

    const content = document.createElement("div");
    content.className = RULE_CONTENT;

    const title = document.createElement("div");
    title.className = RULE_TITLE;
    title.textContent = rule.title;

    const desc = document.createElement("div");
    desc.className = RULE_DESCRIPTION;
    desc.textContent = rule.unlocked ? rule.description : "???";

    content.appendChild(title);
    content.appendChild(desc);

    item.appendChild(icon);
    item.appendChild(content);
    list.appendChild(item);
  });

  return list;
}
