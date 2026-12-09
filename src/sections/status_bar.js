import { STATUS_BAR, STATUS_ITEM, STATUS_BUTTON, PROGRESS_TRACK, PROGRESS_FILL } from "../styles.js";
import { computeScore, formatTime } from "../utils/score.js";

export function createStatusBar(onQuit) {
  const element = document.createElement("div");
  const bar = document.createElement("div");
  bar.className = STATUS_BAR;
  const quit = document.createElement("button");
  quit.type = "button";
  quit.className = STATUS_BUTTON;
  quit.textContent = "← Levels";
  quit.addEventListener("click", onQuit);
  const [rules, time, score] = Array.from({ length: 3 }, () => {
    const item = document.createElement("span");
    item.className = STATUS_ITEM;
    return item;
  });
  bar.append(quit, rules, time, score);

  const track = document.createElement("div");
  track.className = PROGRESS_TRACK;
  const fill = document.createElement("div");
  fill.className = PROGRESS_FILL;
  track.appendChild(fill);
  element.append(bar, track);

  function update(state) {
    const passed = state.rules.filter((rule) => rule.passed).length;
    rules.textContent = `${state.level.icon} ${passed}/${state.rules.length}`;
    time.textContent = `⏱ ${formatTime(state.seconds)}`;
    score.textContent = `★ ${state.won ? state.score : computeScore(state.level.base, state.seconds, state.hintCost)}`;
    fill.style.width = `${(passed / state.rules.length) * 100}%`;
  }

  return { element, update };
}
