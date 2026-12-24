const CORRECT_PASS = "3018";
const HOLD_DURATION = 5000;
const RADIUS = 68;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const screenPassword = document.getElementById("screen-password");
const screenFingerprint = document.getElementById("screen-fingerprint");
const screenReveal = document.getElementById("screen-reveal");
const screenFinal = document.getElementById("screen-final");
const screenLetter = document.getElementById("screen-letter");
const screenHug = document.getElementById("screen-hug");
const screenMicroscope = document.getElementById("screen-microscope");
const screenMaze = document.getElementById("screen-maze");
const screenChristmas = document.getElementById("screen-christmas");

const passInput = document.getElementById("password-input");
const btnSubmit = document.getElementById("btn-submit");
const errorMsg = document.getElementById("error-msg");

const fpBtn = document.getElementById("fp-btn");
const fpStatus = document.getElementById("fp-status");
const progressCircle = document.getElementById("progress-circle");
progressCircle.style.strokeDasharray = CIRCUMFERENCE;
progressCircle.style.strokeDashoffset = CIRCUMFERENCE;

const heartsContainer = document.getElementById("hearts-container");
const btnNextPage = document.getElementById("btn-next-page");
const btnToLetter = document.getElementById("btn-to-letter");
const btnToHug = document.getElementById("btn-to-hug");
const btnToMicroscope = document.getElementById("btn-to-microscope");
const btnToMaze = document.getElementById("btn-to-maze");
const btnToChristmas = document.getElementById("btn-to-christmas");
const btnRestart = document.getElementById("btn-restart");

const cinemaTitle = document.getElementById("cinema-title");
const typewriterText = document.getElementById("typewriter-text");
const typeCursor = document.getElementById("type-cursor");
const cinemaLine = document.getElementById("cinema-line");
const cinemaSub = document.getElementById("cinema-sub");

const hugStage = document.getElementById("hug-stage");
const charAndres = document.getElementById("char-andres");
const charValentina = document.getElementById("char-valentina");
const btnHugStep = document.getElementById("btn-hug-step");
const hugCounter = document.getElementById("hug-counter");
const hugDoneMsg = document.getElementById("hug-done-msg");

const microArena = document.getElementById("micro-arena");
const microLens = document.getElementById("micro-lens");
const microSecretText = document.getElementById("micro-secret-text");
const microSlide = document.getElementById("micro-slide");
const microStatus = document.getElementById("micro-status");

const mazeBoard = document.getElementById("maze-board");
const mazePlayer = document.getElementById("maze-player");
const mazeGoal = document.getElementById("maze-goal");
const mazeWinOverlay = document.getElementById("maze-win-overlay");
const mazeStatus = document.getElementById("maze-status");
const mazeCheerPill = document.getElementById("maze-cheer-pill");

const xmasStage = document.getElementById("xmas-stage");
const xmasSpeech = document.getElementById("xmas-speech");
const bigHeartOverlay = document.getElementById("big-heart-overlay");
const btnXmasTrigger = document.getElementById("btn-xmas-trigger");
const btnXmasReplay = document.getElementById("btn-xmas-replay");

// Partículas de destellos al tocar cualquier parte de la pantalla
const SPARKLE_SYMBOLS = ["✦", "✧", "♥", "✨", "⋆"];
const SPARKLE_COLORS = ["#ff4d7d", "#e64980", "#ffd43b", "#ff87ab", "#c2255c"];

document.addEventListener("pointerdown", (e) => {
  const count = Math.random() < 0.5 ? 2 : 3;
  for (let i = 0; i < count; i++) {
    const sp = document.createElement("span");
    sp.className = "tap-sparkle";
    sp.textContent = SPARKLE_SYMBOLS[Math.floor(Math.random() * SPARKLE_SYMBOLS.length)];
    sp.style.color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
    sp.style.left = `${e.clientX}px`;
    sp.style.top = `${e.clientY}px`;
    sp.style.fontSize = `${Math.random() * 7 + 11}px`;
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.9 - 0.45);
    const dist = 24 + Math.random() * 24;
    sp.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    sp.style.setProperty("--ty", `${Math.sin(angle) * dist - 14}px`);
    sp.style.setProperty("--rot", `${Math.floor(Math.random() * 60 - 30)}deg`);
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 800);
  }
});

// Efecto máquina de escribir cinematográfico (Pantalla 4)
let typeTimers = [];
function clearTypeTimers() {
  typeTimers.forEach(t => clearTimeout(t));
  typeTimers = [];
}

function startTypewriter() {
  clearTypeTimers();
  const fullPhrase = "Andrés te ama mucho";
  typewriterText.textContent = "";
  typeCursor.classList.remove("hidden");
  cinemaTitle.classList.remove("cinema-done-glow");
  cinemaLine.classList.remove("visible");
  cinemaSub.classList.remove("visible");
  btnToLetter.classList.remove("visible");

  for (let i = 0; i < fullPhrase.length; i++) {
    const t = setTimeout(() => {
      typewriterText.textContent += fullPhrase[i];
    }, 320 + i * 95);
    typeTimers.push(t);
  }

  const doneDelay = 320 + fullPhrase.length * 95 + 320;
  typeTimers.push(setTimeout(() => {
    typeCursor.classList.add("hidden");
    cinemaTitle.classList.add("cinema-done-glow");
    cinemaLine.classList.add("visible");
    cinemaSub.classList.add("visible");
    for (let k = 0; k < 8; k++) {
      setTimeout(() => spawnHeart(true), k * 110);
    }
  }, doneDelay));

  typeTimers.push(setTimeout(() => {
    btnToLetter.classList.add("visible");
  }, doneDelay + 650));
}

function showScreen(screenToShow) {
  [
    screenPassword,
    screenFingerprint,
    screenReveal,
    screenFinal,
    screenLetter,
    screenHug,
    screenMicroscope,
    screenMaze,
    screenChristmas
  ].forEach(s => s.classList.remove("active"));
  screenToShow.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (screenToShow === screenFinal) {
    startTypewriter();
  }
}

function checkPassword() {
  const val = passInput.value.trim();
  if (val === CORRECT_PASS) {
    errorMsg.textContent = "";
    showScreen(screenFingerprint);
  } else {
    errorMsg.textContent = "Contraseña incorrecta, intenta de nuevo.";
    passInput.value = "";
    passInput.focus();
  }
}

btnSubmit.addEventListener("click", checkPassword);
passInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPassword();
});

let holdStart = null;
let rafId = null;
let unlocked = false;

function startHold(e) {
  if (unlocked) return;
  if (e.type === "touchstart") e.preventDefault();
  fpBtn.classList.add("holding");
  holdStart = performance.now();

  function update(now) {
    const elapsed = now - holdStart;
    const progress = Math.min(elapsed / HOLD_DURATION, 1);
    progressCircle.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);

    const remaining = Math.ceil((HOLD_DURATION - elapsed) / 1000);
    if (progress < 1) {
      fpStatus.textContent = `No lo sueltes... ${remaining}s`;
      rafId = requestAnimationFrame(update);
    } else {
      unlocked = true;
      fpBtn.classList.remove("holding");
      fpStatus.textContent = "¡Identidad confirmada!";
      setTimeout(() => {
        showScreen(screenReveal);
      }, 300);
    }
  }

  rafId = requestAnimationFrame(update);
}

function cancelHold() {
  if (unlocked) return;
  fpBtn.classList.remove("holding");
  if (rafId) cancelAnimationFrame(rafId);
  progressCircle.style.strokeDashoffset = CIRCUMFERENCE;
  fpStatus.textContent = "Mantén presionado los 5 segundos completos.";
}

fpBtn.addEventListener("mousedown", startHold);
fpBtn.addEventListener("touchstart", startHold, { passive: false });
window.addEventListener("mouseup", cancelHold);
window.addEventListener("touchend", cancelHold);
window.addEventListener("touchcancel", cancelHold);

function spawnHeart(boost = false) {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  const symbols = ["❤", "♥", "♡", "💕"];
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  const size = Math.random() * (boost ? 24 : 20) + 14;
  heart.style.fontSize = `${size}px`;
  heart.style.left = `${Math.random() * 100}vw`;
  const duration = Math.random() * 3.5 + 4;
  heart.style.animationDuration = `${duration}s`;
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

for (let i = 0; i < 14; i++) {
  setTimeout(() => spawnHeart(false), i * 200);
}
setInterval(() => spawnHeart(false), 320);

btnNextPage.addEventListener("click", () => showScreen(screenFinal));
btnToLetter.addEventListener("click", () => showScreen(screenLetter));
btnToHug.addEventListener("click", () => showScreen(screenHug));
btnToMicroscope.addEventListener("click", () => showScreen(screenMicroscope));
btnToMaze.addEventListener("click", () => showScreen(screenMaze));
btnToChristmas.addEventListener("click", () => {
  resetChristmas();
  showScreen(screenChristmas);
});

// Minijuego 1: 5 toques para abrazarse y besarse
const MAX_HUG_STEPS = 5;
let hugSteps = 0;

function updateHugScene() {
  const stepPx = (hugSteps / MAX_HUG_STEPS) * 82;
  if (hugSteps >= MAX_HUG_STEPS) {
    charAndres.style.transform = `translateX(${stepPx}px) rotate(4deg)`;
    charValentina.style.transform = `translateX(-${stepPx}px) rotate(-5deg)`;
    hugStage.classList.add("hugging");
    hugDoneMsg.classList.add("visible");
    btnHugStep.style.display = "none";
    btnToMicroscope.style.display = "inline-block";
    for (let i = 0; i < 20; i++) {
      setTimeout(() => spawnHeart(true), i * 85);
    }
  } else {
    charAndres.style.transform = `translateX(${stepPx}px)`;
    charValentina.style.transform = `translateX(-${stepPx}px)`;
    hugStage.classList.remove("hugging");
    hugDoneMsg.classList.remove("visible");
    btnHugStep.style.display = "inline-block";
    btnHugStep.textContent = `Acercarlos (${hugSteps + 1}/${MAX_HUG_STEPS})`;
    btnToMicroscope.style.display = "none";
  }
  hugCounter.textContent = `Toques: ${hugSteps} / ${MAX_HUG_STEPS}`;
}

btnHugStep.addEventListener("click", () => {
  if (hugSteps < MAX_HUG_STEPS) {
    hugSteps += 1;
    updateHugScene();
  }
});

// Minijuego 2: Arrastrar muestra al microscopio
let isDraggingSlide = false;
let slideFocused = false;
let dragOffsetX = 0;
let dragOffsetY = 0;

function resetMicroscope() {
  slideFocused = false;
  isDraggingSlide = false;
  microLens.classList.remove("focused");
  microSlide.classList.remove("placed");
  microSlide.style.left = "50%";
  microSlide.style.top = "";
  microSlide.style.bottom = "14px";
  microSlide.style.transform = "translateX(-50%)";
  microSecretText.style.filter = "blur(7px)";
  microSecretText.style.opacity = "0.38";
  microStatus.textContent = "Muestra desenfocada... llévala al lente";
  btnToMaze.style.display = "none";
}

microSlide.addEventListener("pointerdown", (e) => {
  if (slideFocused) return;
  isDraggingSlide = true;
  microSlide.setPointerCapture(e.pointerId);
  const slideRect = microSlide.getBoundingClientRect();
  dragOffsetX = e.clientX - slideRect.left;
  dragOffsetY = e.clientY - slideRect.top;
  microSlide.style.transition = "none";
  microSlide.style.transform = "none";
  microSlide.style.bottom = "auto";
});

microSlide.addEventListener("pointermove", (e) => {
  if (!isDraggingSlide || slideFocused) return;
  const arenaRect = microArena.getBoundingClientRect();
  let newLeft = e.clientX - arenaRect.left - dragOffsetX;
  let newTop = e.clientY - arenaRect.top - dragOffsetY;

  newLeft = Math.max(8, Math.min(arenaRect.width - microSlide.offsetWidth - 8, newLeft));
  newTop = Math.max(8, Math.min(arenaRect.height - microSlide.offsetHeight - 8, newTop));

  microSlide.style.left = `${newLeft}px`;
  microSlide.style.top = `${newTop}px`;

  const lensRect = microLens.getBoundingClientRect();
  const slideRect = microSlide.getBoundingClientRect();
  const lensCx = lensRect.left + lensRect.width / 2;
  const lensCy = lensRect.top + lensRect.height / 2;
  const slideCx = slideRect.left + slideRect.width / 2;
  const slideCy = slideRect.top + slideRect.height / 2;
  const dist = Math.hypot(lensCx - slideCx, lensCy - slideCy);

  const maxDist = 180;
  const closeness = Math.max(0, Math.min(1, 1 - dist / maxDist));
  const blurVal = (1 - closeness) * 7;
  microSecretText.style.filter = `blur(${blurVal.toFixed(1)}px)`;
  microSecretText.style.opacity = (0.38 + closeness * 0.62).toFixed(2);

  if (dist < 58) {
    slideFocused = true;
    isDraggingSlide = false;
    microLens.classList.add("focused");
    microSlide.classList.add("placed");
    microSecretText.style.filter = "blur(0px)";
    microSecretText.style.opacity = "1";
    microStatus.textContent = "¡Muestra enfocada al 100%! ♡";
    btnToMaze.style.display = "inline-block";
    for (let i = 0; i < 16; i++) {
      setTimeout(() => spawnHeart(true), i * 95);
    }
  } else {
    microStatus.textContent = "Sigue acercando el portaobjetos al lente...";
  }
});

microSlide.addEventListener("pointerup", () => {
  if (!slideFocused) {
    isDraggingSlide = false;
    microSlide.style.transition = "opacity 0.35s ease, transform 0.2s ease";
  }
});

// Minijuego 3: Laberinto complejo 11x11
const CELL = 28;
const BOARD_SIZE = 308;
const MAZE_GRID = [
  [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
  [1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

const wallRects = [];
for (let r = 0; r < MAZE_GRID.length; r++) {
  for (let c = 0; c < MAZE_GRID[r].length; c++) {
    if (MAZE_GRID[r][c] === 1) {
      const wall = document.createElement("div");
      wall.className = "maze-wall";
      const x = c * CELL + 1.5;
      const y = r * CELL + 1.5;
      const w = CELL - 3;
      const h = CELL - 3;
      wall.style.left = `${x}px`;
      wall.style.top = `${y}px`;
      wall.style.width = `${w}px`;
      wall.style.height = `${h}px`;
      mazeBoard.appendChild(wall);
      wallRects.push({ x, y, w, h });
    }
  }
}

const GOAL_X = 10 * CELL + CELL / 2;
const GOAL_Y = 10 * CELL + CELL / 2;
mazeGoal.style.left = `${GOAL_X - 13}px`;
mazeGoal.style.top = `${GOAL_Y - 14}px`;

const CHEER_POINTS = [
  { row: 2, col: 0, msg: "¡Tú puedes, princesa! 💕", shown: false },
  { row: 4, col: 5, msg: "¡Eres la mejor! ✨", shown: false },
  { row: 6, col: 1, msg: "¡Sigue así, mi amor! 💖", shown: false },
  { row: 8, col: 4, msg: "¡Ya casi llegas a mis brazos! 🥰", shown: false }
];
let cheerTimer = null;

function showCheerMessage(text) {
  mazeCheerPill.textContent = text;
  mazeCheerPill.classList.add("show");
  if (cheerTimer) clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => {
    mazeCheerPill.classList.remove("show");
  }, 2800);
}

let playerX = CELL / 2;
let playerY = CELL / 2;
const HIT_HALF = 7;
let isDraggingMaze = false;
let mazeWon = false;

function renderMazePlayer() {
  mazePlayer.style.left = `${playerX - 12}px`;
  mazePlayer.style.top = `${playerY - 13.5}px`;
}

function collidesAt(cx, cy) {
  if (cx - HIT_HALF < 0 || cx + HIT_HALF > BOARD_SIZE || cy - HIT_HALF < 0 || cy + HIT_HALF > BOARD_SIZE) {
    return true;
  }
  for (const w of wallRects) {
    if (
      cx + HIT_HALF > w.x &&
      cx - HIT_HALF < w.x + w.w &&
      cy + HIT_HALF > w.y &&
      cy - HIT_HALF < w.y + w.h
    ) {
      return true;
    }
  }
  return false;
}

function checkCheers() {
  for (const cp of CHEER_POINTS) {
    if (!cp.shown) {
      const cx = cp.col * CELL + CELL / 2;
      const cy = cp.row * CELL + CELL / 2;
      if (Math.hypot(playerX - cx, playerY - cy) < 26) {
        cp.shown = true;
        showCheerMessage(cp.msg);
        spawnHeart(true);
        break;
      }
    }
  }
}

function movePlayerToward(targetX, targetY) {
  const steps = 12;
  const dx = (targetX - playerX) / steps;
  const dy = (targetY - playerY) / steps;

  for (let i = 0; i < steps; i++) {
    if (!collidesAt(playerX + dx, playerY)) {
      playerX += dx;
    }
    if (!collidesAt(playerX, playerY + dy)) {
      playerY += dy;
    }
  }
  renderMazePlayer();
  checkCheers();

  const distToGoal = Math.hypot(playerX - GOAL_X, playerY - GOAL_Y);
  if (distToGoal < 20 && !mazeWon) {
    mazeWon = true;
    isDraggingMaze = false;
    mazeWinOverlay.classList.add("visible");
    mazeStatus.textContent = "¡Llegaste! ♡";
    btnToChristmas.style.display = "inline-block";
    showCheerMessage("¡Lo lograste, mi amor! 💋");
    for (let i = 0; i < 24; i++) {
      setTimeout(() => spawnHeart(true), i * 80);
    }
  }
}

function resetMaze() {
  mazeWon = false;
  isDraggingMaze = false;
  playerX = CELL / 2;
  playerY = CELL / 2;
  CHEER_POINTS.forEach(cp => cp.shown = false);
  mazeCheerPill.classList.remove("show");
  renderMazePlayer();
  mazeWinOverlay.classList.remove("visible");
  mazeStatus.textContent = "Mantén tu dedo sobre Valentina y guíala hasta Andrés";
  btnToChristmas.style.display = "none";
}

mazeBoard.addEventListener("pointerdown", (e) => {
  if (mazeWon) return;
  const rect = mazeBoard.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;
  if (Math.hypot(px - playerX, py - playerY) < 42) {
    isDraggingMaze = true;
    mazeBoard.setPointerCapture(e.pointerId);
  }
});

mazeBoard.addEventListener("pointermove", (e) => {
  if (!isDraggingMaze || mazeWon) return;
  const rect = mazeBoard.getBoundingClientRect();
  const targetX = Math.max(8, Math.min(BOARD_SIZE - 8, e.clientX - rect.left));
  const targetY = Math.max(8, Math.min(BOARD_SIZE - 8, e.clientY - rect.top));
  movePlayerToward(targetX, targetY);
});

mazeBoard.addEventListener("pointerup", () => {
  isDraggingMaze = false;
});

// Pantalla 9: Secuencia de Navidad
let xmasPlaying = false;
let xmasTimers = [];

function clearXmasTimers() {
  xmasTimers.forEach(t => clearTimeout(t));
  xmasTimers = [];
}

function resetChristmas() {
  clearXmasTimers();
  xmasPlaying = false;
  xmasStage.classList.remove("hugging");
  xmasSpeech.classList.remove("visible", "love-big");
  xmasSpeech.textContent = "";
  bigHeartOverlay.classList.remove("visible");
  btnXmasTrigger.style.display = "inline-block";
  btnXmasTrigger.disabled = false;
  btnXmasTrigger.textContent = "Toca aquí ✨";
  btnXmasReplay.style.display = "none";
}

function playChristmasSequence() {
  if (xmasPlaying) return;
  xmasPlaying = true;
  btnXmasTrigger.disabled = true;
  btnXmasTrigger.style.display = "none";

  // 1) Primer abrazo y beso + frase de Navidad
  xmasStage.classList.add("hugging");
  xmasSpeech.classList.remove("love-big");
  xmasSpeech.textContent = "“Lo único que quiero para esta Navidad y para todas las demás es estar contigo.”";
  xmasSpeech.classList.add("visible");
  for (let i = 0; i < 14; i++) {
    setTimeout(() => spawnHeart(true), i * 100);
  }

  // 2) Pequeña pausa para preparar el segundo abrazo y beso
  xmasTimers.push(setTimeout(() => {
    xmasStage.classList.remove("hugging");
    xmasSpeech.classList.remove("visible");
  }, 3600));

  // 3) Segunda frase "Te amo." + segundo abrazo y beso
  xmasTimers.push(setTimeout(() => {
    xmasSpeech.textContent = "“Te amo.”";
    xmasSpeech.classList.add("love-big", "visible");
    xmasStage.classList.add("hugging");
    for (let i = 0; i < 18; i++) {
      setTimeout(() => spawnHeart(true), i * 85);
    }
  }, 4250));

  // 4) Corazón muy grande bombeando
  xmasTimers.push(setTimeout(() => {
    bigHeartOverlay.classList.add("visible");
    btnXmasReplay.style.display = "inline-block";
    for (let i = 0; i < 24; i++) {
      setTimeout(() => spawnHeart(true), i * 80);
    }
  }, 6400));
}

btnXmasTrigger.addEventListener("click", playChristmasSequence);
xmasStage.addEventListener("click", () => {
  if (!xmasPlaying) playChristmasSequence();
});
btnXmasReplay.addEventListener("click", () => {
  resetChristmas();
  setTimeout(playChristmasSequence, 150);
});

btnRestart.addEventListener("click", () => {
  unlocked = false;
  progressCircle.style.strokeDashoffset = CIRCUMFERENCE;
  fpStatus.textContent = "Esperando tu toque...";
  hugSteps = 0;
  updateHugScene();
  resetMicroscope();
  resetMaze();
  resetChristmas();
  passInput.value = "";
  errorMsg.textContent = "";
  showScreen(screenPassword);
});

updateHugScene();
resetMicroscope();
resetMaze();
resetChristmas();
