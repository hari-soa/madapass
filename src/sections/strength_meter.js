import { METER_WRAPPER, METER_TRACK, METER_FILL, METER_TEXT, METER_COLORS } from "../styles.js";
import { estimateStrength } from "../utils/strength.js";

export function createStrengthMeter() {
  const element = document.createElement("div");
  element.className = METER_WRAPPER;
  const track = document.createElement("div");
  track.className = METER_TRACK;
  const fill = document.createElement("div");
  track.appendChild(fill);
  const text = document.createElement("p");
  text.className = METER_TEXT;
  element.append(track, text);

  function update(password) {
    const { percent, label, crackTime } = estimateStrength(password);
    fill.className = `${METER_FILL} ${METER_COLORS[Math.min(2, Math.floor(percent / 40))]}`;
    fill.style.width = `${percent}%`;
    text.textContent = password ? `${label} · estimated brute force time: ${crackTime}` : "Strength meter";
  }

  return { element, update };
}
