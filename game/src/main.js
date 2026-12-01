// main.js — menyalakan permainan: baca ?shot=, gambar, pasang input.

import { newGarden } from './state.js';
import { draw, W, H } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('garden');
canvas.width = W;
canvas.height = H;

const state = newGarden();
const ui = { mouse: null, hoverPlot: -1, muted: false, canvas };

const params = new URLSearchParams(window.location.search);
const shot = Number(params.get('shot') || 0);
if (shot >= 1 && shot <= 4) {
  applyShot(state, shot);
  ui.staged = true;
}

function redraw() {
  draw(state, ui);
}

attachInput(canvas, state, ui, redraw);
redraw();

// Tanda untuk alat uji: game siap digambar.
window.__gardenReady = true;
window.__gardenState = state;
