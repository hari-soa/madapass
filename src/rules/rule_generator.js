import { BASIC_RULES } from "./basic_rules.js";
import { SAFETY_RULES } from "./safety_rules.js";
import { CULTURE_RULES } from "./culture_rules.js";
import { PUZZLE_RULES } from "./puzzle_rules.js";
import { createRomanRule, createDigitRule, createAtomicRule, createTraitorRule } from "./numeric_rules.js";
import { createLemurRule, createFeedRule, createBoldRule, createFireRule } from "./event_rules.js";
import { shuffle } from "../utils/random_utils.js";
import { splitCharacters } from "../utils/text_utils.js";

export const LEVELS = [
  { id: "easy", name: "Easy", icon: "🌱", count: 8, base: 1000, plan: { basic: 2, safety: 1, culture: 3, puzzle: 2 }, numeric: [], traitor: false, events: false },
  { id: "normal", name: "Normal", icon: "🌴", count: 15, base: 2000, plan: { basic: 3, safety: 2, culture: 4, puzzle: 4 }, numeric: [createDigitRule], traitor: true, events: false },
  { id: "hard", name: "Hard", icon: "🌋", count: 23, base: 3000, plan: { basic: 3, safety: 2, culture: 4, puzzle: 6 }, numeric: [createRomanRule, createDigitRule, createAtomicRule], traitor: true, events: true },
];

function draw(templates, count) {
  const order = [];
  while (order.length < count) order.push(...shuffle(templates));
  return order.slice(0, count).map((template) => template());
}

const join = (witness, sample) => (sample ? `${witness} ${sample}` : witness);

export function passesAll(rules, witness) {
  const characters = splitCharacters(witness);
  const bold = { characters, flags: characters.map(() => true) };
  return rules.every((rule) => rule.check(witness, bold));
}

function buildCandidate(level) {
  const basics = draw(BASIC_RULES, level.plan.basic);
  const middle = shuffle([
    ...draw(SAFETY_RULES, level.plan.safety),
    ...draw(CULTURE_RULES, level.plan.culture),
    ...draw(PUZZLE_RULES, level.plan.puzzle),
  ]);
  let witness = [...basics, ...middle].reduce((text, rule) => join(text, rule.sample), "").trim();

  const numeric = level.numeric.map((create) => {
    const rule = create(witness);
    witness = join(witness, rule.sample);
    return rule;
  });

  const events = level.events ? [createLemurRule(), createFeedRule(), createBoldRule(), createFireRule()] : [];
  events.forEach((rule) => {
    witness = join(witness, rule.sample);
  });

  const traitor = level.traitor ? createTraitorRule(witness) : null;
  if (level.traitor && !traitor) return null;

  const rules = [...basics, ...middle, ...numeric, ...(traitor ? [traitor] : []), ...events];
  if (traitor) rules.filter((rule) => rule.refresh).forEach((rule) => rule.refresh(traitor.banned));
  return rules;
}

export const buildWitness = (rules) => rules.reduce((text, rule) => join(text, rule.source ? rule.source.sample : rule.sample), "").trim();

export function generateGame(levelId) {
  const level = LEVELS.find((entry) => entry.id === levelId);
  for (let attempt = 0; attempt < 500; attempt++) {
    const rules = buildCandidate(level);
    if (!rules) continue;
    const unique = new Set(rules.map((rule) => rule.description)).size === rules.length;
    if (unique && passesAll(rules, buildWitness(rules))) {
      return { level, rules: rules.map((rule, index) => ({ ...rule, source: rule, number: index + 1, passed: false })) };
    }
  }
  throw new Error("Could not generate a solvable game");
}
