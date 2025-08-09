import { wordBanks, templates } from "./data.js";

// Return an integer from 0 up to max-1
function randInt(max) {
  return Math.floor(Math.random() * max);
}

// Pick a random word from a named list (e.g., "emotion")
function pick(key) {
  const arr = wordBanks[key];
  if (!arr || arr.length === 0) throw new Error(`Missing word bank: ${key}`);
  return arr[randInt(arr.length)];
}

// Choose a template by bucket: 0–10, 11–20, 21–30
function pickTemplate() {
  const r = Math.floor(Math.random() * 31); // 0..30 inclusive
  if (r <= 10) return templates[0];  // 0–10 -> first template
  if (r <= 20) return templates[1];  // 11–20 -> second template
  return templates[2];               // 21–30 -> third template
}

// Replace ${placeholders} with words from the matching bank
function fillTemplate(tpl) {
  return tpl.replace(/\$\{(.*?)\}/g, (_match, key) => pick(key));
}

// Public function the main file will use
export function generateMessage() {
  const tpl = pickTemplate();
  return fillTemplate(tpl);
}