//
// 2026-wk12-r8-g8

function setup() {
  createCanvas(windowWidth, windowHeight);
  // createCanvas(dimX * 2, dimY * 2);
  noStroke();
  background(0);
  startTime = millis();
  init_specs();
  create_ui();
}
function draw() {
  let spec = specs[index];
  // if (spec.completed) {
  // fill(0);
  // let h = divBarSize;
  // let y = spec.y0 + spec.y;
  // if (spec.y > dimY - divBarSize) {
  //   h = dimY - spec.y;
  //   // console.log('index', index, 'h', h);
  // }
  // rect(offsetX + spec.x0, y, dimX, h);
  // }
  draw_line(spec);
  if (spec.y == 0) {
    // pixel block completed
    xBlockIndex = (xBlockIndex + 1) % xBlockCount;
    if (xBlockIndex == 0) {
      yBlockIndex = (yBlockIndex + 1) % yBlockCount;
    }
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
