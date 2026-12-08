import {
  PASSWORD_SECTION,
  PASSWORD_LABEL,
  PASSWORD_INPUT_WRAPPER,
  PASSWORD_INPUT,
  PASSWORD_LENGTH,
  NEW_PASSWORD_BUTTON,
} from "../styles.js";

export function renderPasswordInput(state, onPasswordChange, onNewPassword) {
  const section = document.createElement("div");
  section.className = PASSWORD_SECTION;

  const label = document.createElement("label");
  label.className = PASSWORD_LABEL;
  label.textContent = "Please choose a password";
  label.setAttribute("for", "password-field");

  const wrapper = document.createElement("div");
  wrapper.className = PASSWORD_INPUT_WRAPPER;

  const input = document.createElement("input");
  input.id = "password-field";
  input.type = "text";
  input.className = PASSWORD_INPUT;
  input.value = state.password;
  input.placeholder = "Enter password...";
  input.autocomplete = "off";
  input.spellcheck = false;

  const lengthBadge = document.createElement("span");
  lengthBadge.className = PASSWORD_LENGTH;
  lengthBadge.textContent = String(state.password.length);

  input.addEventListener("input", (e) => {
    onPasswordChange(e.target.value);
  });

  wrapper.appendChild(input);
  wrapper.appendChild(lengthBadge);

  const button = document.createElement("button");
  button.type = "button";
  button.className = NEW_PASSWORD_BUTTON;
  button.textContent = "New Password";
  button.addEventListener("click", onNewPassword);

  section.appendChild(label);
  section.appendChild(wrapper);
  section.appendChild(button);

  return { section, input, lengthBadge };
}
