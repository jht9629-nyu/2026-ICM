// rotate 90 degrees by coordinate mapping
let img;
let rot = 0;
let loc = { y: 0 };
let running = 1;
let imgUrl = 'https://j4u2.com/dice/2026-12/IMG_8165-clock-draw-256.jpeg';
// let imgUrl = 'IMG_8165-clock-draw-256.jpeg';

// Load the image and create a p5.Image object.
async function setup() {
  img = await loadImage(imgUrl);
  pixelDensity(1);
  createCanvas(256, 256);
}

function draw() {
  if (!running) return;
  // draw_img();
  loadPixels();
  // for (let y = 0; y < height; y++) {
  let y = loc.y;
  for (let x = 0; x < width; x++) {
    let px = img.get(x, y);
    if (rot == 0) {
      set(x, y, px);
    } else if (rot == 1) {
      set(width - y, x, px); // 90
    } else if (rot == 2) {
      set(width - x, height - y, px); // 180
    } else if (rot == 3) {
      set(y, height - x, px); // 270
    }
  }
  // }
  loc.y = (loc.y + 1) % height;
  if (loc.y == 0) {
    running = 0;
    rotateNext();
    setTimeout(startRunning, 2 * 1000);
  }
  updatePixels();
}

function startRunning() {
  running = 1;
}

function draw_img() {
  // Display the image on the canvas.
  image(img, 0, 0, width, height);
}

function mousePressed() {
  running ^= 1;
  console.log('running', running);
}

function rotateNext() {
  loc.y = 0;
  rot = (rot + 1) % 4;
  console.log('rot', rot);
}
