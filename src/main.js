import "./index.css";
import { APP_CONTAINER } from "./styles.js";
import { renderHeader } from "./sections/header.js";
import { renderPasswordInput } from "./sections/password_input.js";
import { createRulesList } from "./sections/rules_list.js";
import { renderEndBanner } from "./sections/win_banner.js";
import { createGameState, updatePassword, toggleBold, evaluateRules } from "./rules/rule_engine.js";
import { createHazards } from "./events/hazards.js";

let state = createGameState(refresh);
const hazards = createHazards(() => state, applyPassword);
const passwordInput = renderPasswordInput(applyPassword, applyBold);
const rulesList = createRulesList(passwordInput.insert);
const banner = document.createElement("div");

const container = document.createElement("main");
container.className = APP_CONTAINER;
container.append(renderHeader(), passwordInput.section, banner, rulesList.element);
document.querySelector("#app").appendChild(container);

function applyPassword(password) {
  if (state.lost) return;
  updatePassword(state, password);
  refresh();
}

function applyBold(from, to) {
  toggleBold(state, from, to);
  refresh();
}

function refresh() {
  const egg = state.rules.find((rule) => rule.id === "egg");
  const hadEgg = egg.passed;
  const started = state.password !== "" || state.unlockedCount > 1;
  const unlockedRule = started && !state.lost ? evaluateRules(state) : null;
  state.lost = state.lost || (hadEgg && !egg.passed);

  const unlocked = started ? state.rules.slice(0, state.unlockedCount) : [];
  const failedIds = new Set(unlocked.filter((rule) => !rule.passed).map((rule) => rule.id));
  const showBold = unlocked.some((rule) => rule.id === "bold_vowels");

  passwordInput.update(state, failedIds, showBold);
  rulesList.update(unlocked);
  banner.replaceChildren(...(state.won || state.lost ? [renderEndBanner(state, restart)] : []));
  if (state.won || state.lost) hazards.stop();

  if (unlockedRule) {
    if (unlockedRule.id === "fire") hazards.startFire();
    if (unlockedRule.id === "chicken") hazards.hatch();
    refresh();
  }
}

function restart() {
  hazards.stop();
  state = createGameState(refresh);
  rulesList.reset();
  refresh();
  passwordInput.input.focus();
}

refresh();
passwordInput.input.focus();
