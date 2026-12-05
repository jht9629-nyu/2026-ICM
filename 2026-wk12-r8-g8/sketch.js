//
// 2026-wk12-r8-g8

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

function setup() {
  createCanvas(windowWidth, windowHeight);
  // createCanvas(dimX * 2, dimY * 2);
  noStroke();
  background(0);
  startTime = millis();
  init_specs();
  create_ui();
}
function create_ui() {
  // place below the last spec block, stacked top to bottom:
  //   color chip + hex + rgb
  //   number reporting
  //   slider
  //   FF button
  let last = last_spec();
  let uiDiv = createDiv('');
  uiDiv.position(0, last.y0 + dimY + progressGap + progressBarH + 8);
  uiDiv.style('color', 'white');
  uiDiv.style('font-family', 'monospace');

  let rgbRow = createDiv('').parent(uiDiv);
  rgbRow.style('display', 'flex');
  rgbRow.style('align-items', 'center');
  rgbRow.style('gap', '8px');
  colorChip = createDiv('').parent(rgbRow);
  colorChip.size(16, 16);
  colorChip.style('border', '1px solid gray');
  rgbSpan = createSpan('').parent(rgbRow);

  infoDiv = createDiv('').parent(uiDiv);
  let spec = specs[index];
  bSlider = createSlider(spec.bStepBase, spec.bStepEnd - 1, spec.b, 1).parent(uiDiv);
  bSlider.style('display', 'block');
  bSlider.size(dimX);
  bSlider.input(function () {
    specs[index].b = bSlider.value();
  });

  let ffRow = createDiv('').parent(uiDiv);
  let ffButton = createButton('FF').parent(ffRow);
  // cycleSpan = createSpan('').parent(ffRow);
  // cycleSpan.style('margin-left', '8px');
  ffButton.mousePressed(function () {
    index = specs.length - 1;
    specs[index].b = 254;
    nextBase();
  });
  // https://github.com/jht9629-nyu/2026-ICM
  createSpan(' https://github.com/jht9629-nyu/2026-ICM').parent(ffRow);
}
function last_spec() {
  return specs[specs.length - 1];
}
function hex2(n) {
  return n.toString(16).padStart(2, '0').toUpperCase();
}
function update_ui() {
  let spec = specs[index];
  // bStepEnd is exclusive: b resets when b >= bStepEnd
  bSlider.attribute('min', spec.bStepBase);
  bSlider.attribute('max', spec.bStepEnd - 1);
  bSlider.value(spec.b);
  let { r, g, b } = last_rgb;
  colorChip.style('background-color', `rgb(${r},${g},${b})`);
  let flap = formatLapse(millis() - startTime);
  let lapseHist = lapseHistory.map(formatLapse).join(' ');
  let str = '' + bCount + ' ' + cycleCount + ' ' + flap + ' ' + lapseHist;
  rgbSpan.html('#' + hex2(r) + hex2(g) + hex2(b) + ` rgb(${r},${g},${b}) ` + str);
  // cycleSpan.html();
  infoDiv.html('[' + spec.index + '](' + spec.bStepBase + ' ' + spec.b + ' ' + spec.bStepEnd + ') ');
}
function formatLapse(ms) {
  let sec = ms / 1000;
  if (sec < 60) {
    return sec.toFixed(2) + 's';
  }
  return (sec / 60).toFixed(2) + 'm';
}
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
function draw() {
  let spec = specs[index];
  if (spec.completed) {
    fill(0);
    let h = divBarSize;
    let y = spec.y0 + spec.y;
    if (spec.y > dimY - divBarSize) {
      h = dimY - spec.y;
      // console.log('index', index, 'h', h);
    }
    rect(offsetX + spec.x0, y, dimX, h);
  }
  draw_line(spec);
  if (spec.y == 0) {
    // pixel block completed
    bCount += 1;
    if (!spec.completed) {
      spec.completed = 1;
    } else {
      spec.completed += 1;
    }
    spec.inverted ^= 1;
    index = (index + 1) % specs.length;
    if (index == 0) {
      // Back at top left, next b
      nextBase();
    }
  }
  draw_progress();
  update_ui();
}
function draw_progress() {
  // progress bar below the last block, spans the width of the screen
  // with one slot per bCount (256 slots)
  // slots up to bCount keep their recorded last_rgb,
  // the rest of the bar is the inverse of last_rgb
  let last = last_spec();
  let y = last.y0 + dimY + progressGap;
  let slotW = width / 256;
  // round slot edges to whole pixels so adjacent slots don't leave gaps
  let x = floor(bCount * slotW);
  let x1 = floor((bCount + 1) * slotW);
  let { r, g, b } = last_rgb;
  fill(255 - r, 255 - g, 255 - b);
  rect(x1, y, width - x1, progressBarH);
  fill(r, g, b);
  rect(x, y, x1 - x, progressBarH);
}
function nextBase() {
  for (let spec of specs) {
    spec.b += 1;
    if (spec.b >= spec.bStepEnd) {
      spec.b = spec.bStepBase;
      console.log('nextBase index', spec.index, 'reset b', spec.b, 'frameRate()', frameRate().toFixed(1));
      if (spec.index == specs.length - 1) {
        record_lapseSec();
      }
    }
  }
}
function record_lapseSec() {
  let lapseSec = (millis() - startTime) / 1000;
  console.log('lapseSec', lapseSec.toFixed(3), formatLapse(lapseSec), 'bCount', bCount);
  lapseHistory.push(millis() - startTime);
  if (lapseHistory.length > 5) lapseHistory.shift();
  startTime = millis();
  cycleCount += 1;
  bCount = 0;
}
function draw_line(spec) {
  // draw one line
  for (let x = 0; x < dimX; x++) {
    // let nb = (spec.b + spec.bStep) % 255;
    let { r, g, b } = spec;
    last_rgb.r = r;
    last_rgb.g = g;
    last_rgb.b = b;
    if (spec.inverted) {
      r = 255 - r;
      g = 255 - g;
      b = 255 - b;
    }
    fill(r, g, b);
    // if (x == dimX - 1 && spec.y == dimY - 1 && spec.index == specs.length - 1) {
    //   console.log('corner rgb', spec.r, spec.g, spec.b, 'index', index, 'frameRate()', frameRate().toFixed(1));
    // }
    rect(offsetX + spec.x0 + x, spec.y0 + spec.y, 1, 1);
    spec.r += 1;
    if (spec.r > 255) {
      spec.r = 0;
      spec.g += 1;
      if (spec.g > 255) {
        // console.log('index', spec.index, 'spec.g > 255');
        spec.g = 0;
      }
    }
  }
  spec.y += 1;
  if (spec.y >= dimY) {
    spec.y = 0;
  }
  // console.log('x0', x0, 'y0', y0, 'r=', r, ' g=', g, ' b=', b);
}

// https://editor.p5js.org/jht1900/sketches/r1FHIxu0b
// Exotic rose BLACK -first sketch

// https://editor.p5js.org/jht9629-nyu/sketches/pm_Hh0xh4
// 2026-wk12-jht1900-first v1.2
// extend y

// https://editor.p5js.org/jht9629-nyu/sketches/MpY0L88I8
// 2026-wk12-jht1900-first v1.1
// use fill and rect for single pixel

// https://editor.p5js.org/jht9629-nyu/sketches/bp3xsrrUw
// 2026-wk12-jht1900-first v1
// p5@2.3.4 - shows grid, no grid in p5.js/0.5.11
