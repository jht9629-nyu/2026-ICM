// Load the image and create a p5.Image object.
async function setup() {
  img = await loadImage('IMG_8165-clock-draw-256.jpeg');
  createCanvas(100, 100);
}

function draw() {
  // Display the image on the canvas.
  image(img, 0, 0, width, height);
}
