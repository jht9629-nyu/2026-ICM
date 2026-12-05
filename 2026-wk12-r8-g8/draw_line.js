//
// 2026-wk12-r8-g8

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
