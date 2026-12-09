import { PASSWORD_SECTION, PASSWORD_LABEL, PASSWORD_ROW, PASSWORD_EDITOR, PASSWORD_MIRROR, PASSWORD_INPUT, PASSWORD_LENGTH, PASSWORD_MARK, BOLD_BUTTON } from "../styles.js";
import { splitCharacters, findElements } from "../utils/text_utils.js";

function markedOffsets(password, failedIds) {
  const offsets = new Set();
  const addMatches = (pattern) => {
    for (const match of password.matchAll(pattern)) {
      for (let i = 0; i < match[0].length; i++) offsets.add(match.index + i);
    }
  };
  if (failedIds.has("digit_sum")) addMatches(/\d/g);
  if (failedIds.has("roman_product")) addMatches(/[IVXLCDM]/g);
  if (failedIds.has("atomic_sum")) {
    findElements(password).forEach(({ symbol, start }) => {
      for (let i = 0; i < symbol.length; i++) offsets.add(start + i);
    });
  }
  return offsets;
}

export function renderPasswordInput(onPasswordChange, onToggleBold) {
  const section = document.createElement("div");
  section.className = PASSWORD_SECTION;

  const label = document.createElement("label");
  label.className = PASSWORD_LABEL;
  label.textContent = "Create your password";
  label.htmlFor = "password-field";

  const row = document.createElement("div");
  row.className = PASSWORD_ROW;
  const editor = document.createElement("div");
  editor.className = PASSWORD_EDITOR;
  const mirror = document.createElement("div");
  mirror.className = PASSWORD_MIRROR;
  mirror.setAttribute("aria-hidden", "true");

  const input = document.createElement("textarea");
  input.id = "password-field";
  input.className = PASSWORD_INPUT;
  input.rows = 1;
  input.autocomplete = "off";
  input.spellcheck = false;

  const length = document.createElement("span");
  length.className = PASSWORD_LENGTH;

  const boldButton = document.createElement("button");
  boldButton.type = "button";
  boldButton.className = BOLD_BUTTON;
  boldButton.textContent = "Bold";
  boldButton.hidden = true;

  input.addEventListener("input", () => onPasswordChange(input.value.replace(/\n/g, "")));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") event.preventDefault();
  });
  boldButton.addEventListener("click", () => {
    onToggleBold(input.selectionStart, input.selectionEnd);
    input.focus();
  });

  editor.append(mirror, input);
  row.append(editor, length);
  section.append(label, row, boldButton);

  function insert(text) {
    input.setRangeText(text, input.selectionStart, input.selectionEnd, "end");
    onPasswordChange(input.value);
    input.focus();
  }

  function update(state, failedIds, showBold) {
    if (input.value !== state.password) {
      const caret = input.selectionStart;
      input.value = state.password;
      input.setSelectionRange(caret, caret);
    }
    input.readOnly = state.lost || state.won;
    boldButton.hidden = !showBold;

    const marks = markedOffsets(state.password, failedIds);
    let offset = 0;
    const characters = splitCharacters(state.password);
    mirror.replaceChildren(
      ...characters.map((character, i) => {
        const span = document.createElement("span");
        span.textContent = character;
        if (state.boldFlags[i]) span.style.fontWeight = "700";
        if (marks.has(offset)) span.className = PASSWORD_MARK;
        offset += character.length;
        return span;
      }),
      "​"
    );
    length.textContent = String(characters.length);
  }

  return { section, input, insert, update };
}
