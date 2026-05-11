const form = document.querySelector("#kissForm");
const input = document.querySelector("#kissCount");
const list = document.querySelector("#kissList");
const statusText = document.querySelector("#kissStatus");
const oneMoreButton = document.querySelector("#oneMore");
const clearButton = document.querySelector("#clearKisses");
const music = document.querySelector("#bgMusic");
const musicToggle = document.querySelector("#musicToggle");
const musicStatus = document.querySelector("#musicStatus");
const canvas = document.querySelector("#kissCanvas");
const ctx = canvas.getContext("2d");

function ordinal(number) {
  const lastTwo = number % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return `${number}th`;

  const last = number % 10;
  if (last === 1) return `${number}st`;
  if (last === 2) return `${number}nd`;
  if (last === 3) return `${number}rd`;
  return `${number}th`;
}

function clampKisses(value) {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) return 1;
  return Math.min(Math.max(parsed, 1), 500);
}

function makeKissLine(index) {
  const item = document.createElement("p");
  item.className = "kiss-item";
  item.style.animationDelay = `${Math.min(index * 0.012, 0.6)}s`;
  item.innerHTML = `I love you <strong>❤️😘❤️</strong>. Your ${ordinal(index)} kiss 😘`;
  return item;
}

function updateStatus(total) {
  statusText.textContent = `Delivered ${total} ${total === 1 ? "kiss" : "kisses"} for Pritha.`;
}

function renderKisses(total) {
  list.replaceChildren();
  for (let index = 1; index <= total; index += 1) {
    list.appendChild(makeKissLine(index));
  }
  updateStatus(total);
  list.scrollTop = list.scrollHeight;
}

function currentTotal() {
  return list.querySelectorAll(".kiss-item").length;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const total = clampKisses(input.value);
  input.value = total;
  renderKisses(total);
});

oneMoreButton.addEventListener("click", () => {
  const total = Math.min(currentTotal() + 1 || 1, 500);
  input.value = total;
  list.appendChild(makeKissLine(total));
  updateStatus(total);
  list.scrollTop = list.scrollHeight;
});

clearButton.addEventListener("click", () => {
  list.replaceChildren();
  statusText.textContent = "Waiting for your answer...";
});

function updateMusicUi() {
  if (!music || !musicToggle || !musicStatus) return;
  const playing = !music.paused && !music.ended;
  musicToggle.hidden = false;
  musicToggle.textContent = playing ? "Pause Music" : "Start Music";
  musicStatus.textContent = playing ? "Music is playing in loop." : "Autoplay was blocked. Tap Start Music once.";
}

function playMusic(showBlockedMessage = false) {
  if (!music) return Promise.resolve();
  music.autoplay = true;
  music.loop = true;
  music.muted = false;
  music.volume = 0.72;
  return music.play()
    .then(updateMusicUi)
    .catch(() => {
      if (showBlockedMessage) updateMusicUi();
    });
}

if (music && musicToggle) {
  musicToggle.hidden = true;
  music.addEventListener("play", updateMusicUi);
  music.addEventListener("pause", updateMusicUi);
  musicToggle.addEventListener("click", () => {
    if (music.paused) {
      playMusic(true);
    } else {
      music.pause();
    }
  });
  music.addEventListener("canplay", () => playMusic(false), { once: true });
  window.addEventListener("DOMContentLoaded", () => playMusic(false), { once: true });
  window.addEventListener("load", () => playMusic(true), { once: true });
  document.addEventListener("pointerdown", (event) => {
    if (event.target.closest("#musicToggle")) return;
    playMusic(true);
  }, { once: true });
  document.addEventListener("touchstart", () => playMusic(true), { once: true });
  document.addEventListener("keydown", () => playMusic(true), { once: true });
  playMusic(false);
  setTimeout(() => playMusic(true), 250);
}

let width = 0;
let height = 0;
let hearts = [];

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createHearts() {
  hearts = Array.from({ length: 34 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 14 + Math.random() * 20,
    speed: 0.22 + Math.random() * 0.58,
    drift: -0.25 + Math.random() * 0.5,
    opacity: 0.16 + Math.random() * 0.24,
    symbol: Math.random() > 0.45 ? "♥" : "😘"
  }));
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  hearts.forEach((heart) => {
    ctx.globalAlpha = heart.opacity;
    ctx.font = `${heart.size}px Georgia, serif`;
    ctx.fillStyle = heart.symbol === "♥" ? "#d84f73" : "#d7a955";
    ctx.fillText(heart.symbol, heart.x, heart.y);

    heart.y -= heart.speed;
    heart.x += heart.drift;

    if (heart.y < -40) {
      heart.y = height + 40;
      heart.x = Math.random() * width;
    }
    if (heart.x < -40 || heart.x > width + 40) {
      heart.x = Math.random() * width;
    }
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createHearts();
});

resizeCanvas();
createHearts();
draw();
