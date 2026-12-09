import { APP_CONTAINER, GAME_GRID, GAME_SIDE, GAME_MAIN } from "./styles.js";
import { renderHeader } from "./sections/header.js";
import { renderLevelMenu } from "./sections/level_menu.js";
import { createGuidePanel } from "./sections/guide_panel.js";
import { createBackdrop } from "./sections/backdrop.js";
import { createFactCard } from "./sections/facts_panel.js";
import { createStatusBar } from "./sections/status_bar.js";
import { createStrengthMeter } from "./sections/strength_meter.js";
import { renderPasswordInput } from "./sections/password_input.js";
import { createRulesList } from "./sections/rules_list.js";
import { renderEndBanner } from "./sections/win_banner.js";
import { createGameState, updatePassword, toggleBold, evaluateRules } from "./rules/rule_engine.js";
import { createHazards } from "./events/hazards.js";
import { launchConfetti } from "./events/confetti.js";
import { computeScore, saveBest } from "./utils/score.js";

export function mountGame(root) {
  const container = document.createElement("main");
  container.className = APP_CONTAINER;
  root.append(createBackdrop(), container);

  let game = null;

  function showMenu() {
    stopGame();
    container.replaceChildren(renderHeader(), renderLevelMenu(startGame));
  }

  function stopGame() {
    if (!game) return;
    game.hazards.stop();
    game.guide?.destroy();
    clearInterval(game.clock);
    game = null;
  }

  function startGame(levelId) {
    stopGame();
    const state = createGameState(levelId);
    const current = { state };
    current.hazards = createHazards(() => state, applyPassword);
    current.statusBar = createStatusBar(showMenu);
    current.meter = createStrengthMeter();
    current.input = renderPasswordInput(applyPassword, (from, to) => {
      toggleBold(state, from, to);
      refresh();
    });
    current.rules = createRulesList({
      onInsert: current.input.insert,
      onChange: () => refresh(),
      onHint: () => {
        state.hints += 1;
        refresh();
      },
    });
    current.banner = document.createElement("div");
    current.clock = setInterval(() => {
      if (!state.started || state.won || state.lost || document.hidden) return;
      state.seconds += 1;
      current.statusBar.update(state);
    }, 1000);
    game = current;

    const guide = createGuidePanel(state.level, () => current.input.input.focus());
    current.guide = guide;
    const side = document.createElement("div");
    side.className = GAME_SIDE;
    side.append(current.statusBar.element, current.input.section, current.meter.element, current.banner, createFactCard());
    const main = document.createElement("div");
    main.className = GAME_MAIN;
    main.appendChild(current.rules.element);
    const grid = document.createElement("div");
    grid.className = GAME_GRID;
    grid.append(side, main);

    container.replaceChildren(renderHeader(guide.toggle), guide.element, grid);
    refresh();
    guide.open();
  }

  function applyPassword(password) {
    if (!game || game.state.won || game.state.lost) return;
    updatePassword(game.state, password);
    refresh();
  }

  function refresh() {
    const { state, hazards, statusBar, meter, input, rules, banner } = game;
    const finished = state.won || state.lost;
    const lemur = state.rules.find((rule) => rule.id === "lemur");
    const hadLemur = Boolean(lemur && lemur.passed);
    const unlockedRule = state.started && !finished ? evaluateRules(state) : null;
    state.lost = state.lost || (hadLemur && !lemur.passed);

    const visible = state.started ? state.rules.slice(0, state.unlockedCount) : [];
    const failedIds = new Set(visible.filter((rule) => !rule.passed).map((rule) => rule.id));
    input.update(state, failedIds, visible.some((rule) => rule.id === "bold_vowels"));
    meter.update(state.password);
    rules.update(visible, state.password);

    if (!finished && (state.won || state.lost)) {
      hazards.stop();
      if (state.won) {
        state.score = computeScore(state.level.base, state.seconds, state.hints);
        saveBest(state.level.id, state.score);
        launchConfetti();
      }
      banner.replaceChildren(renderEndBanner(state, () => startGame(state.level.id)));
      input.update(state, failedIds, false);
    }
    statusBar.update(state);

    if (unlockedRule) {
      if (unlockedRule.id === "fire") hazards.startFire();
      if (unlockedRule.id === "feed") hazards.startMeals();
      refresh();
    }
  }

  showMenu();

  return () => {
    stopGame();
    root.replaceChildren();
  };
}
