//
// 2026-wk12-r8-g8
// global variables and init_specs

let dimX = 256;
let dimY = 256;
let specs = [
  // { x0: 0, y0: 0, bStepBase: 0 },
];
let index = 0;
let bandSize;
let divBarSize = 4;
let startTime;
let bSlider;
let infoDiv;
let last_rgb = { r: 0, g: 0, b: 0 };
let colorChip;
let rgbSpan;
let cycleCount = 0;
let lapseHistory = []; // last 5 lapse times in ms
// let cycleSpan;
let bCount = 0;
let progressBarH = 3;
let progressGap = 4; // space between last block and progress bar + ui
let offsetX = 0;
let xBlockIndex = 0;
let yBlockIndex = 0;
let xBlockCount;
let yBlockCount = 0;

function init_specs() {
  let index = 0;
  let x0 = 0;
  let y0 = 0;
  while (true) {
    let spec = {};
    specs.push(spec);
    spec.x = 0;
    spec.y = 0;
    spec.r = 0;
    spec.g = 0;
    spec.b = 0;
    spec.x0 = x0;
    spec.y0 = y0;
    spec.inverted = 0;
    spec.index = index;
    index += 1;
    x0 += dimX;
    if (x0 + dimX > width) {
      x0 = 0;
      y0 += dimY;
      if (xBlockCount == undefined) {
        xBlockCount = index;
      }
      yBlockCount += 1;
      if (y0 + dimY > height) {
        console.log('init_specs: - y0 >= height', y0, 'height', height);
        break;
      }
    }
  }
  // spread 256 b values as evenly as possible:
  // the last (256 % n) bands get one extra value,
  // so the last spec has the widest band and its wrap ends the cycle
  let n = specs.length;
  bandSize = Math.floor(256 / n);
  let extra = 256 % n;
  console.log('init_specs: - specs.length', n, 'bandSize', bandSize, 'extra', extra);
  let stepBase = 0;
  for (let spec of specs) {
    let size = bandSize + (spec.index >= n - extra ? 1 : 0);
    spec.b = stepBase;
    spec.bStepBase = stepBase;
    spec.bStepEnd = stepBase + size;
    stepBase += size;
  }
  let last = last_spec();
  let w = last.x0 + dimX;
  let diff = width - w;
  offsetX = Math.floor(diff) / 2;
}
function last_spec() {
  return specs[specs.length - 1];
}
