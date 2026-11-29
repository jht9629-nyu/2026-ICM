// https://editor.p5js.org/jht9629-nyu/sketches/pm_Hh0xh4
// 2026-wk12-jht1900-first v1.2
// extend y

// https://editor.p5js.org/jht9629-nyu/sketches/MpY0L88I8
// 2026-wk12-jht1900-first v1.1
// use fill and rect for single pixel

// https://editor.p5js.org/jht9629-nyu/sketches/bp3xsrrUw
// 2026-wk12-jht1900-first v1
// p5@2.3.4 - shows grid, no grid in p5.js/0.5.11
let dimX = 256 * 1;
let dimY = 256 * 2;
let bStep = 250;
function setup() {
  createCanvas(dimX, dimY);
  noStroke();
  background(0);
  let r = 0;
  let g = 0;
  let b = 0;
  for (let y = 0; y < dimY; y++) {
    for (let x = 0; x < dimX; x++) {
      // fill(g, r, b);
      fill(r, g, b);
      rect(x, y, 1, 1);
      r += 1;
      if (r > 255) {
        r = 0;
        g += 1;
        if (g > 255) {
          g = 0;
          b += bStep;
          if (b > 255) {
            b = 0;
          }
        }
      }
    }
  }
  console.log("r=" + r + " g=" + g + " b=" + b);
}

// https://editor.p5js.org/jht1900/sketches/r1FHIxu0b
// Exotic rose BLACK -first sketch
