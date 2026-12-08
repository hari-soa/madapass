import "./index.css";
import { APP_CONTAINER, APP_SUBTITLE } from "./styles.js";
import { renderHeader } from "./sections/header.js";
import { renderPasswordInput } from "./sections/password_input.js";
import { renderRulesList } from "./sections/rules_list.js";
import { renderWinBanner } from "./sections/win_banner.js";
import { createGameState, updatePassword, resetGame } from "./rules/rule_engine.js";

let state = createGameState();
const app = document.querySelector("#app");

function render() {
  app.innerHTML = "";
  const container = document.createElement("div");
  container.className = APP_CONTAINER;

  container.appendChild(renderHeader());

  const subtitle = document.createElement("p");
  subtitle.className = APP_SUBTITLE;
  subtitle.textContent = "Create a password that satisfies every rule. Rules unlock as you progress.";
  container.appendChild(subtitle);

  const { section: inputSection, input, lengthBadge } = renderPasswordInput(
    state,
    handlePasswordChange,
    handleNewPassword
  );
  container.appendChild(inputSection);

  const rulesList = renderRulesList(state);
  container.appendChild(rulesList);

  if (state.won) {
    container.appendChild(renderWinBanner(state.password));
  }

  app.appendChild(container);

  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
  lengthBadge.textContent = String(state.password.length);
}

function handlePasswordChange(value) {
  updatePassword(state, value);
  render();
}

function handleNewPassword() {
  state = resetGame();
  render();
}

render();
