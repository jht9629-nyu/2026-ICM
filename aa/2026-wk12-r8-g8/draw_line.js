//
// 2026-wk12-r8-g8

function draw_line(spec) {
  // draw one line
  let x1, y1;
  // spec.inverted = 0;
  for (let x = 0; x < dimX; x++) {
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
    x1 = x;
    y1 = spec.y;
    if (yBlockIndex % 2 == 0) {
      if (xBlockIndex % 2 == 0) {
        // top left - rotate 270
        x1 = spec.y;
        y1 = dimY - x;
      }
    } else if (xBlockIndex % 2 == 0) {
      // bottom left - rotate 180
      x1 = dimX - x;
      y1 = dimY - spec.y;
    } else {
      // bottom right - rotate 90
      x1 = dimX - spec.y;
      y1 = x;
    }
    rect(offsetX + spec.x0 + x1, spec.y0 + y1, 1, 1);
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
