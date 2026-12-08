import { generateRuleSet } from "./rule_catalog.js";

export function createGameState() {
  const rules = generateRuleSet(12);
  return {
    rules,
    password: "",
    unlockedCount: 3,
    won: false,
  };
}

export function updatePassword(state, password) {
  state.password = password;
  evaluateRules(state);
  return state;
}

function evaluateRules(state) {
  let allCurrentPassed = true;
  for (let i = 0; i < state.rules.length; i++) {
    const rule = state.rules[i];
    if (!rule.unlocked) {
      rule.passed = false;
      continue;
    }
    rule.passed = rule.check(state.password);
    if (!rule.passed) allCurrentPassed = false;
  }

  if (allCurrentPassed && state.unlockedCount < state.rules.length) {
    const nextIndex = state.unlockedCount;
    if (nextIndex < state.rules.length) {
      state.rules[nextIndex].unlocked = true;
      state.unlockedCount += 1;
      evaluateRules(state);
    }
  }

  state.won =
    state.unlockedCount >= state.rules.length &&
    state.rules.every((r) => r.passed);
}

export function resetGame() {
  return createGameState();
}
