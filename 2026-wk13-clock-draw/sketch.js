let img;
let rot = 0;
let loc = { y: 0 };

// Load the image and create a p5.Image object.
async function setup() {
  img = await loadImage('IMG_8165-clock-draw-256.jpeg');
  pixelDensity(1);
  createCanvas(256, 256);
}

function draw() {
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
  loc.y += 1;
  if (loc.y >= height) {
    loc.y = (loc.y + 1) % height;
  }
  updatePixels();
}

function draw_img() {
  // Display the image on the canvas.
  image(img, 0, 0, width, height);
}

function mousePressed() {
  loc.y = 0;
  rot = (rot + 1) % 4;
  console.log('rot', rot);
}
