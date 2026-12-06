const FRUITS = ["🍎", "🍊", "🍒", "🍋", "🍇", "🍓"]; // changes every 10 fruits
const N = 20; // board is N x N
const SPEED = 130; // ms per move (lower = faster)
const SPEED_UP = 0; // ms faster per fruit (0 = same speed all game, try 2 for a gentle speed-up)
const COLORS = {
  tileA: "#141417",
  tileB: "#101013",
  body: "#d6203f",
  head: "#ff3d63",
};

const $ = (id) => document.getElementById(id);
const canvas = $("board");
const ctx = canvas.getContext("2d");
const S = canvas.width / N;

let snake,
  dir,
  next,
  food,
  bombs,
  score,
  timer,
  best = 0,
  running = false;

const same = (a, b) => a.x === b.x && a.y === b.y;
const has = (list, p) => list.some((c) => same(c, p));
const fruitIndex = () => Math.floor(score / 10) % FRUITS.length;

const near = (a, b, d) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < d;

// random empty cell that passes the test "ok" (undefined if there is none)
function freeSpot(ok = () => true) {
  const cells = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const p = { x, y };
      if (!has(snake, p) && !has(bombs, p) && !same(p, food) && ok(p))
        cells.push(p);
    }
  }
  return cells[Math.floor(Math.random() * cells.length)];
}

// fruit never spawns next to a bomb
function placeFood() {
  food = freeSpot((p) => !bombs.some((b) => near(p, b, 2))) || freeSpot();
}

// 1 bomb at the start, +1 for every 4 fruits, max 8
function addBombs() {
  while (bombs.length < Math.min(8, 1 + Math.floor(score / 4))) {
    // bombs spawn away from the snake's head and away from the fruit
    const p = freeSpot((p) => !near(p, snake[0], 5) && !near(p, food, 2));
    if (!p) break;
    bombs.push(p);
  }
}

function init() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  dir = next = { x: 1, y: 0 };
  food = { x: -1, y: -1 };
  bombs = [];
  score = 0;
  placeFood();
  addBombs();
  updateHud();
}

function start() {
  clearTimeout(timer);
  init();
  running = true;
  $("overlay").hidden = true;
  loop();
}

function loop() {
  dir = next;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
  const hitBomb = has(bombs, head);
  const hitWall = head.x < 0 || head.y < 0 || head.x >= N || head.y >= N;

  if (hitBomb || hitWall || has(snake, head)) return gameOver(hitBomb);

  snake.unshift(head);
  if (same(head, food)) {
    score++;
    placeFood();
    if (!food) return gameOver(false); // board is full: you win
    addBombs();
    updateHud();
  } else {
    snake.pop();
  }
  draw();
  timer = setTimeout(loop, Math.max(70, SPEED - score * SPEED_UP));
}

function gameOver(bomb) {
  running = false;
  best = Math.max(best, score);
  $("best").textContent = best;
  $("title").textContent = bomb ? "Boom!" : "Game over";
  $("text").textContent =
    "You ate " + score + (score === 1 ? " fruit." : " fruits.");
  $("btn").textContent = "Play again";
  $("overlay").hidden = false;
}

function updateHud() {
  $("score").textContent = score;
  $("fruit").textContent = FRUITS[fruitIndex()] + " " + (score % 10) + "/10";
}

function draw() {
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      ctx.fillStyle = (x + y) % 2 ? COLORS.tileA : COLORS.tileB;
      ctx.fillRect(x * S, y * S, S, S);
    }
  }

  ctx.font = S * 0.8 + "px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    FRUITS[fruitIndex()],
    food.x * S + S / 2,
    food.y * S + S / 2 + 1,
  );
  bombs.forEach((b) =>
    ctx.fillText("💣", b.x * S + S / 2, b.y * S + S / 2 + 1),
  );

  snake.forEach((p, i) => {
    ctx.fillStyle = i ? COLORS.body : COLORS.head;
    ctx.beginPath();
    ctx.roundRect(p.x * S + 1, p.y * S + 1, S - 2, S - 2, 6);
    ctx.fill();
  });

  // eyes
  const cx = snake[0].x * S + S / 2,
    cy = snake[0].y * S + S / 2;
  ctx.fillStyle = "#fff";
  [-1, 1].forEach((side) => {
    ctx.beginPath();
    ctx.arc(
      cx + dir.x * 4 - dir.y * side * 5,
      cy + dir.y * 4 + dir.x * side * 5,
      2.5,
      0,
      7,
    );
    ctx.fill();
  });
}

// ----- controls -----
const KEYS = {
  arrowup: [0, -1],
  w: [0, -1],
  arrowdown: [0, 1],
  s: [0, 1],
  arrowleft: [-1, 0],
  a: [-1, 0],
  arrowright: [1, 0],
  d: [1, 0],
};

function turn(x, y) {
  if (x !== -dir.x || y !== -dir.y) next = { x, y }; // can't reverse into yourself
}

document.addEventListener("keydown", (e) => {
  const k = KEYS[e.key.toLowerCase()];
  if (k) {
    e.preventDefault();
    turn(k[0], k[1]);
  } else if ((e.key === " " || e.key === "Enter") && !running) start();
});

let touch;
canvas.addEventListener(
  "touchstart",
  (e) => {
    touch = e.touches[0];
  },
  { passive: true },
);
canvas.addEventListener("touchend", (e) => {
  const t = e.changedTouches[0];
  const dx = t.clientX - touch.clientX,
    dy = t.clientY - touch.clientY;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
  Math.abs(dx) > Math.abs(dy) ? turn(Math.sign(dx), 0) : turn(0, Math.sign(dy));
});

$("btn").addEventListener("click", start);

init();
draw();
