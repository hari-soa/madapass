import "./index.css";
import { APP_CONTAINER, APP_SUBTITLE } from "./styles.js";
import { renderHeader } from "./sections/header.js";
import { renderPasswordInput } from "./sections/password_input.js";
import { renderRulesList } from "./sections/rules_list.js";
import { renderWinBanner } from "./sections/win_banner.js";
import { createGameState, updatePassword, resetGame } from "./rules/rule_engine.js";

let state = createGameState();
const app = document.querySelector("#app");

const container = document.createElement("div");
container.className = APP_CONTAINER;

const subtitle = document.createElement("p");
subtitle.className = APP_SUBTITLE;
subtitle.textContent = "Create a password that satisfies every rule. Rules unlock as you progress.";

const { section: inputSection, input, lengthBadge } = renderPasswordInput(
  state,
  handlePasswordChange,
  handleNewPassword
);

const results = document.createElement("div");

container.append(renderHeader(), subtitle, inputSection, results);
app.appendChild(container);

function renderResults() {
  lengthBadge.textContent = String(state.password.length);
  results.replaceChildren(renderRulesList(state));
  if (state.won) {
    results.appendChild(renderWinBanner(state.password));
  }
}

function handlePasswordChange(value) {
  updatePassword(state, value);
  renderResults();
}

function handleNewPassword() {
  state = resetGame();
  input.value = state.password;
  renderResults();
  input.focus();
}

renderResults();
input.focus();
