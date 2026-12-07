//
// 2026-wk12-r8-g8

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

  // https://github.com/jht9629-nyu/2026-ICM
  createSpan(' https://github.com/jht9629-nyu/2026-ICM').parent(uiDiv);

  infoDiv = createDiv('').parent(uiDiv);

  let ffRow = createDiv('').parent(uiDiv);
  let ffButton = createButton('FF').parent(ffRow);
  // cycleSpan = createSpan('').parent(ffRow);
  // cycleSpan.style('margin-left', '8px');
  ffButton.mousePressed(function () {
    index = specs.length - 1;
    specs[index].b = 254;
    nextBase();
  });

  let spec = specs[index];
  bSlider = createSlider(spec.bStepBase, spec.bStepEnd - 1, spec.b, 1).parent(ffRow);
  bSlider.style('display', 'inline');
  bSlider.size(dimX);
  bSlider.input(function () {
    specs[index].b = bSlider.value();
  });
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
function hex2(n) {
  return n.toString(16).padStart(2, '0').toUpperCase();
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
