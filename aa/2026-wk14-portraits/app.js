// Play each sketch in the iframe for a fixed time, then advance.
// Keys: right/space = next, left = previous, p = pause/resume

const DELAY_SEC = 10;

const frame = document.getElementById('frame');
const urlEl = document.getElementById('url');
const indexEl = document.getElementById('index');
const timerEl = document.getElementById('timer');
const qrImg = document.getElementById('qrImg');
const qrLink = document.getElementById('qrLink');

let current = -1;
let endTime = 0;
let paused = false;
let pausedRemaining = 0;
const editorLinks = {}; // sketch url -> editor url

// Read the first p5 editor link from the comment at the top of sketch.js
async function getEditorLink(sketchUrl) {
  if (editorLinks[sketchUrl]) return editorLinks[sketchUrl];
  let link;
  try {
    const res = await fetch(sketchUrl + 'sketch.js');
    const text = await res.text();
    const m = text.match(/\/\/\s*(https:\/\/editor\.p5js\.org\/\S+)/);
    if (m) link = m[1];
  } catch (err) {
    console.log('getEditorLink err', err);
  }
  if (!link) {
    // fallback: sketch id is the last dash-separated part of the folder name
    const folder = sketchUrl.split('/').filter(Boolean).pop();
    const id = folder.slice(folder.length - 9);
    link = 'https://editor.p5js.org/jht9629-nyu/sketches/' + id;
  }
  editorLinks[sketchUrl] = link;
  return link;
}

function showQR(link) {
  const qr = qrcode(0, 'M');
  qr.addData(link);
  qr.make();
  qrImg.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0 });
  qrLink.href = link;
  qrLink.title = link;
}

async function show(index) {
  current = (index + sketches.length) % sketches.length;
  const sketchUrl = sketches[current];
  frame.src = sketchUrl;
  indexEl.textContent = `${current + 1}/${sketches.length}`;
  const lastPart = sketchUrl.split('/').filter(Boolean).pop();
  urlEl.textContent = lastPart.split('-').reverse().join(' ');
  urlEl.href = sketchUrl;
  endTime = performance.now() + DELAY_SEC * 1000;
  pausedRemaining = DELAY_SEC * 1000;
  qrImg.innerHTML = '';
  const link = await getEditorLink(sketchUrl);
  if (sketches[current] === sketchUrl) showQR(link);
}

function tick() {
  let remaining = paused ? pausedRemaining : endTime - performance.now();
  if (!paused && remaining <= 0) {
    show(current + 1);
    remaining = DELAY_SEC * 1000;
  }
  timerEl.textContent =
    (Math.max(0, remaining) / 1000).toFixed(1) + 'sec' + (paused ? ' ||' : '');
  requestAnimationFrame(tick);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') show(current + 1);
  else if (e.key === 'ArrowLeft') show(current - 1);
  else if (e.key === 'p') {
    if (paused) endTime = performance.now() + pausedRemaining;
    else pausedRemaining = endTime - performance.now();
    paused = !paused;
  }
});

// Prefetch all editor links so QR codes appear immediately
sketches.forEach(getEditorLink);

show(0);
requestAnimationFrame(tick);
