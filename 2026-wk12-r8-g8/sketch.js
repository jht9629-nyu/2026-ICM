//
// 2026-wk12-r8-g8

let dimX = 256;
let dimY = 256;
let specs = [
  { x0: 0, y0: 0, bStepBase: 0 },
  { x0: 256, y0: 0, bStepBase: 64 },
  { x0: 0, y0: 256, bStepBase: 64 * 2 },
  { x0: 256, y0: 256, bStepBase: 64 * 3 },
];
function setup() {
  createCanvas(dimX * 2, dimY * 2);
  noStroke();
  background(0);
  init_specs();
}
function init_specs() {
  let index = 0;
  for (let spec of specs) {
    spec.bStep = spec.bStepBase;
    spec.index = index;
    index += 1;
  }
}
function draw() {
  for (let spec of specs) {
    draw_spec(spec);
  }
  for (let spec of specs) {
    // if (spec.index) {
    spec.bStep += 1;
    // }
    if (spec.bStep > 255) {
      spec.bStep = spec.bStepBase;
    }
  }
}
function draw_spec(spec) {
  let { x0, y0, bStep } = spec;
  let r = 0;
  let g = 0;
  let b = 0;
  for (let y = 0; y < dimY; y++) {
    for (let x = 0; x < dimX; x++) {
      let nb = (b + bStep) % 255;
      fill(r, g, nb);
      // fill(r, g, b);
      // b = (b + bStep) % 255;
      rect(x0 + x, y0 + y, 1, 1);
      r += 1;
      if (r > 255) {
        r = 0;
        g += 1;
        if (g > 255) {
          g = 0;
          b += 1;
          // if (spec.index == 0) {
          //   console.log('b += 1', b, 'bStep', bStep, frameCount);
          // }
          // console.log('index', spec.index, 'b += 1', b, 'bStep', bStep);
          if (b > 255) {
            console.log('index', spec.index, 'reset bStep', spec.bStep, 'bStepBase', spec.bStepBase);
            spec.bStep = spec.bStepBase;
            bStep = spec.bStepBase;
            b = 0;
          }
        }
      }
    }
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
