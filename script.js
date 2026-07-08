const btn = document.querySelector("button");
const main = document.querySelector("main");
const box = document.createElement("box");
box.classList.add("box");
const timer = document.querySelector("#timer");
const overlay = document.querySelector("#overlay");
const restart = document.querySelector("#restart");
const scoree = document.querySelector("#score");

let time = 0;
let score = 0;
let interval;

const randomColor = () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
};

const randomBox = () => {
  let mainH = main.clientHeight - box.offsetHeight;
  let mainW = main.clientWidth - box.offsetWidth;

  box.style.backgroundColor = randomColor();
  main.appendChild(box);

  const ry = Math.random() * mainH;
  const rx = Math.random() * mainW;
  box.style.top = `${ry}px`;
  box.style.left = `${rx}px`;
};

btn.addEventListener("click", () => {
  randomBox();
  clearInterval(interval);
  let time = 0;

  interval = setInterval(() => {
    randomBox();
    time += 1;
    timer.textContent = time;
  }, 1000);

  setTimeout(() => {
    overlay.style.display = "flex";
    clearInterval(interval);
  }, 10000);
});

restart.addEventListener("click", () => {
  overlay.style.display = "none";
  clearInterval(interval);
  time = 0;
  score = 0;
  scoree.textContent = score;
  timer.textContent = time;
});

box.addEventListener("click", () => {
  score += 1;
  scoree.textContent = score;
  box.remove();
});
