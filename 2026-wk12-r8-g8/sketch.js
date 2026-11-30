//
// 2026-wk12-rgb-explore

let dimX = 256;
let dimY = 256;
let bSteps = [0, 64, 64 * 2, 64 * 3];
function setup() {
  createCanvas(dimX * 2, dimY * 2);
  noStroke();
  background(0);
}
function draw() {
  draw_rgb({ x0: 0, y0: 0 }, ([r, g, b]) => {
    b = (b + bSteps[0]) % 255;
    fill(r, g, b);
  });
  draw_rgb({ x0: 256, y0: 0 }, ([r, g, b]) => {
    b = (b + bSteps[1]) % 255;
    fill(r, g, b);
  });
  draw_rgb({ x0: 0, y0: 256 }, ([r, g, b]) => {
    b = (b + bSteps[2]) % 255;
    fill(r, g, b);
  });
  draw_rgb({ x0: 256, y0: 256 }, ([r, g, b]) => {
    b = (b + bSteps[3]) % 255;
    fill(r, g, b);
  });
  for (let index = 1; index < bSteps.length; index++) {
    bSteps[index] += 1;
  }
}
function draw_rgb({ x0, y0 }, fillf) {
  let r = 0;
  let g = 0;
  let b = 0;
  for (let y = 0; y < dimY; y++) {
    for (let x = 0; x < dimX; x++) {
      fillf([r, g, b]);
      rect(x0 + x, y0 + y, 1, 1);
      r += 1;
      if (r > 255) {
        r = 0;
        g += 1;
        if (g > 255) {
          g = 0;
          b += 1;
          if (b > 255) {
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
