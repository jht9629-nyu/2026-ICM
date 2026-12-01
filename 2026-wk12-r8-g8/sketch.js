//
// 2026-wk12-r8-g8

let dimX = 256;
let dimY = 256;
let specs = [
  // { x0: 0, y0: 0, bStepBase: 0 },
];
let bandSize;
function setup() {
  createCanvas(windowWidth, windowHeight);
  // createCanvas(dimX * 2, dimY * 2);
  noStroke();
  background(0);
  init_specs();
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
  bandSize = Math.floor(255 / specs.length);
  console.log('init_specs: - specs.length', specs.length, 'bandSize', bandSize);
  console.log('init_specs: specs.length * bandSize', specs.length * bandSize);
  let stepBase = 0;
  for (let spec of specs) {
    spec.bStep = stepBase;
    spec.bStepBase = stepBase;
    spec.bStepEnd = spec.bStepBase + bandSize;
    if (256 - spec.bStepEnd < bandSize) {
      // add little lift over on last one
      console.log('little lift over', 256 - spec.bStepEnd);
      spec.bStepEnd = 256;
    }
    stepBase += bandSize;
    if (stepBase >= 255) {
      stepBase = 0;
    }
  }
}
function draw() {
  for (let spec of specs) {
    draw_spec(spec);
  }
  // for (let spec of specs) {
  //   spec.bStep += 1;
  //   if (spec.bStep >= spec.bStepBase + bandSize) {
  //     spec.bStep = spec.bStepBase;
  //     console.log('index', spec.index, 'reset bStep', spec.bStep, 'frameRate()', frameRate());
  //   }
  // }
}
function draw_spec(spec) {
  // draw one line
  for (let x = 0; x < dimX; x++) {
    let nb = (spec.b + spec.bStep) % 255;
    fill(spec.r, spec.g, nb);
    rect(spec.x0 + x, spec.y0 + spec.y, 1, 1);
    spec.r += 1;
    if (spec.r > 255) {
      spec.r = 0;
      spec.g += 1;
      if (spec.g > 255) {
        spec.g = 0;
        spec.b += 1;
        if (spec.b > 255) {
          console.log('index', spec.index, 'reset b bStepBase', spec.bStepBase);
          spec.b = 0;
        }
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
