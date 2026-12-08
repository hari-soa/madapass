const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const SPONSORS = ["pepsi", "starbucks", "shell", "mcdonalds", "nike", "apple", "google", "amazon"];
const ELEMENTS = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Fe", "Cu", "Zn", "Ag", "Au", "Pb", "U"];
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const COLORS = ["red", "blue", "green", "yellow", "purple", "orange", "black", "white", "pink"];
const ROMAN = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickAllowed(values, context) {
  return pick(values.filter((value) => {
    if (context.ids.has("no_letter_e") && /e/i.test(value)) return false;
    if (context.ids.has("no_repeating_chars") && /(.)\1/.test(value)) return false;
    return true;
  }));
}

function sumDigits(str) {
  return (str.match(/\d/g) || []).reduce((s, d) => s + parseInt(d, 10), 0);
}

function extractRomans(str) {
  const matches = str.match(/[IVXLCDM]+/g) || [];
  return matches;
}

function romanValue(s) {
  let total = 0;
  let prev = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const v = ROMAN[s[i]] || 0;
    if (v < prev) total -= v;
    else total += v;
    prev = v;
  }
  return total;
}

function productRomans(str) {
  const nums = extractRomans(str).map(romanValue).filter((n) => n > 0);
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a * b, 1);
}

export const RULE_FACTORIES = [
  {
    id: "min_length",
    create: () => {
      const n = randomInt(5, 12);
      return {
        id: "min_length",
        title: `Rule`,
        description: `Your password must be at least ${n} characters.`,
        check: (pw) => pw.length >= n,
        unlockAfter: 0,
      };
    },
  },
  {
    id: "include_number",
    create: () => ({
      id: "include_number",
      title: `Rule`,
      description: "Your password must include a number.",
      check: (pw) => /\d/.test(pw),
      unlockAfter: 0,
    }),
  },
  {
    id: "include_uppercase",
    create: () => ({
      id: "include_uppercase",
      title: `Rule`,
      description: "Your password must include an uppercase letter.",
      check: (pw) => /[A-Z]/.test(pw),
      unlockAfter: 0,
    }),
  },
  {
    id: "include_special",
    create: () => ({
      id: "include_special",
      title: `Rule`,
      description: "Your password must include a special character.",
      check: (pw) => /[^A-Za-z0-9]/.test(pw),
      unlockAfter: 0,
    }),
  },
  {
    id: "include_lowercase",
    create: () => ({
      id: "include_lowercase",
      title: `Rule`,
      description: "Your password must include a lowercase letter.",
      check: (pw) => /[a-z]/.test(pw),
      unlockAfter: 0,
    }),
  },
  {
    id: "digit_sum",
    create: (context) => {
      const base = context.year ? sumDigits(context.year) : 10;
      const target = base + randomInt(5, 15);
      return {
        id: "digit_sum",
        title: `Rule`,
        description: `The digits in your password must add up to ${target}.`,
        check: (pw) => sumDigits(pw) === target,
        unlockAfter: 1,
      };
    },
  },
  {
    id: "include_month",
    create: (context) => {
      const month = pickAllowed(MONTHS, context);
      return {
        id: "include_month",
        title: `Rule`,
        description: `Your password must include the month of ${month}.`,
        check: (pw) => pw.toLowerCase().includes(month),
        unlockAfter: 1,
      };
    },
  },
  {
    id: "include_roman",
    create: () => ({
      id: "include_roman",
      title: `Rule`,
      description: "Your password must include an uppercase Roman numeral.",
      check: (pw) => /[IVXLCDM]/.test(pw),
      unlockAfter: 1,
    }),
  },
  {
    id: "roman_product",
    create: (context) => {
      const targets = context.ids.has("no_repeating_chars")
        ? [20, 25, 30, 40, 50, 60]
        : [20, 25, 30, 35, 40, 42, 50, 60];
      const target = pick(targets);
      return {
        id: "roman_product",
        title: `Rule`,
        description: `The Roman numerals in your password should multiply to ${target}.`,
        check: (pw) => productRomans(pw) === target,
        unlockAfter: 2,
      };
    },
  },
  {
    id: "include_sponsor",
    create: (context) => {
      const sponsor = pickAllowed(SPONSORS, context);
      return {
        id: "include_sponsor",
        title: `Rule`,
        description: `Your password must include one of our sponsors: ${sponsor}.`,
        check: (pw) => pw.toLowerCase().includes(sponsor),
        unlockAfter: 2,
      };
    },
  },
  {
    id: "include_element",
    create: (context) => {
      const elements = context.ids.has("roman_product")
        ? ELEMENTS.filter((symbol) => !/[IVXLCDM]/.test(symbol))
        : ELEMENTS;
      const el = pickAllowed(elements, context);
      return {
        id: "include_element",
        title: `Rule`,
        description: `Your password must include the chemical symbol ${el}.`,
        check: (pw) => pw.includes(el),
        unlockAfter: 2,
      };
    },
  },
  {
    id: "no_letter_e",
    create: () => ({
      id: "no_letter_e",
      title: `Rule`,
      description: "Your password must not contain the letter E.",
      check: (pw) => !/[eE]/.test(pw),
      unlockAfter: 2,
    }),
  },
  {
    id: "length_even",
    create: () => ({
      id: "length_even",
      title: `Rule`,
      description: "Your password length must be an even number.",
      check: (pw) => pw.length % 2 === 0,
      unlockAfter: 1,
    }),
  },
  {
    id: "include_year",
    create: (context) => {
      const year = context.year;
      return {
        id: "include_year",
        title: `Rule`,
        description: `Your password must include the year ${year}.`,
        check: (pw) => pw.includes(year),
        unlockAfter: 2,
      };
    },
  },
  {
    id: "start_with_letter",
    create: () => ({
      id: "start_with_letter",
      title: `Rule`,
      description: "Your password must start with a letter.",
      check: (pw) => /^[A-Za-z]/.test(pw),
      unlockAfter: 0,
    }),
  },
  {
    id: "end_with_number",
    create: () => ({
      id: "end_with_number",
      title: `Rule`,
      description: "Your password must end with a number.",
      check: (pw) => /\d$/.test(pw),
      unlockAfter: 1,
    }),
  },
  {
    id: "include_vowel",
    create: () => ({
      id: "include_vowel",
      title: `Rule`,
      description: "Your password must include a vowel.",
      check: (pw) => /[aeiouAEIOU]/.test(pw),
      unlockAfter: 0,
    }),
  },
  {
    id: "max_length",
    create: () => {
      const n = randomInt(52, 65);
      return {
        id: "max_length",
        title: `Rule`,
        description: `Your password must be at most ${n} characters.`,
        check: (pw) => pw.length <= n,
        unlockAfter: 1,
      };
    },
  },
  {
    id: "include_punctuation",
    create: () => ({
      id: "include_punctuation",
      title: `Rule`,
      description: "Your password must include a punctuation mark (!?.,;:).",
      check: (pw) => /[!?.,;:]/.test(pw),
      unlockAfter: 1,
    }),
  },
  {
    id: "three_numbers",
    create: () => ({
      id: "three_numbers",
      title: `Rule`,
      description: "Your password must include at least three numbers.",
      check: (pw) => (pw.match(/\d/g) || []).length >= 3,
      unlockAfter: 1,
    }),
  },
  {
    id: "include_space",
    create: () => ({
      id: "include_space",
      title: `Rule`,
      description: "Your password must include a space.",
      check: (pw) => pw.includes(" "),
      unlockAfter: 2,
    }),
  },
  {
    id: "palindrome_part",
    create: () => ({
      id: "palindrome_part",
      title: `Rule`,
      description: "Your password must contain a 3-letter palindrome (e.g. aba).",
      check: (pw) => /([a-z])(?!\1)[a-z]\1/i.test(pw),
      unlockAfter: 3,
    }),
  },
  {
    id: "include_color",
    create: (context) => {
      const color = pickAllowed(COLORS, context);
      return {
        id: "include_color",
        title: `Rule`,
        description: `Your password must include the color ${color}.`,
        check: (pw) => pw.toLowerCase().includes(color),
        unlockAfter: 2,
      };
    },
  },
  {
    id: "consecutive_numbers",
    create: () => ({
      id: "consecutive_numbers",
      title: `Rule`,
      description: "Your password must include two consecutive digits (e.g. 12 or 78).",
      check: (pw) => {
        for (let i = 0; i < pw.length - 1; i++) {
          if (/\d/.test(pw[i]) && /\d/.test(pw[i + 1])) {
            if (parseInt(pw[i + 1], 10) === parseInt(pw[i], 10) + 1) return true;
          }
        }
        return false;
      },
      unlockAfter: 2,
    }),
  },
  {
    id: "include_emoji_or_symbol",
    create: () => ({
      id: "include_emoji_or_symbol",
      title: `Rule`,
      description: "Your password must include a symbol from this set: @#*&$",
      check: (pw) => /[@#*&$]/.test(pw),
      unlockAfter: 1,
    }),
  },
  {
    id: "odd_length",
    create: () => ({
      id: "odd_length",
      title: `Rule`,
      description: "Your password length must be an odd number.",
      check: (pw) => pw.length % 2 === 1,
      unlockAfter: 1,
    }),
  },
  {
    id: "include_day",
    create: (context) => {
      const day = pickAllowed(DAYS, context);
      return {
        id: "include_day",
        title: `Rule`,
        description: `Your password must include the day ${day}.`,
        check: (pw) => pw.toLowerCase().includes(day),
        unlockAfter: 2,
      };
    },
  },
  {
    id: "no_repeating_chars",
    create: () => ({
      id: "no_repeating_chars",
      title: `Rule`,
      description: "Your password must not have the same character twice in a row.",
      check: (pw) => !/(.)\1/.test(pw),
      unlockAfter: 2,
    }),
  },
];

function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function selectFactories(count) {
  const excluded = Math.random() < 0.5 ? "length_even" : "odd_length";
  return shuffle(RULE_FACTORIES.filter((factory) => factory.id !== excluded)).slice(0, count);
}

function createContext(factories) {
  const ids = new Set(factories.map((factory) => factory.id));
  const context = { ids, year: null };
  if (ids.has("include_year")) {
    const years = Array.from({ length: 37 }, (_, i) => String(1990 + i));
    context.year = pickAllowed(years, context);
  }
  return context;
}

export function generateRuleSet(count = 12) {
  const factories = selectFactories(count);
  const context = createContext(factories);
  return factories
    .map((factory) => factory.create(context))
    .sort((a, b) => a.unlockAfter - b.unlockAfter)
    .map((rule, index) => ({
      ...rule,
      index: index + 1,
      title: `Rule ${index + 1}`,
      unlocked: index < 3,
    }));
}
