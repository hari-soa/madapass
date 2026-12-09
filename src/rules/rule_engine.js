import { createRules } from "./rule_catalog.js";
import { splitCharacters } from "../utils/text_utils.js";

export function createGameState(onChange) {
  return {
    rules: createRules(onChange),
    password: "",
    boldFlags: [],
    unlockedCount: 1,
    won: false,
    lost: false,
  };
}

export function updatePassword(state, password) {
  const before = splitCharacters(state.password);
  const after = splitCharacters(password);
  let start = 0;
  while (start < before.length && start < after.length && before[start] === after[start]) start++;
  let end = 0;
  while (end < before.length - start && end < after.length - start && before[before.length - 1 - end] === after[after.length - 1 - end]) end++;
  const inserted = Array(after.length - start - end).fill(false);
  state.boldFlags = [...state.boldFlags.slice(0, start), ...inserted, ...state.boldFlags.slice(before.length - end)];
  state.password = password;
}

export function toggleBold(state, from, to) {
  let offset = 0;
  const selected = [];
  splitCharacters(state.password).forEach((character, i) => {
    if (offset < to && offset + character.length > from) selected.push(i);
    offset += character.length;
  });
  const makeBold = selected.some((i) => !state.boldFlags[i]);
  selected.forEach((i) => {
    state.boldFlags[i] = makeBold;
  });
}

export function evaluateRules(state) {
  const bold = [...state.boldFlags];
  bold.characters = splitCharacters(state.password);
  const check = (rule) => {
    rule.passed = rule.check(state.password, bold);
    return rule.passed;
  };

  const unlocked = state.rules.slice(0, state.unlockedCount);
  const allPassed = unlocked.map(check).every(Boolean);

  if (allPassed && state.unlockedCount < state.rules.length) {
    state.unlockedCount += 1;
    return state.rules[state.unlockedCount - 1];
  }

  state.won = allPassed;
  return null;
}
