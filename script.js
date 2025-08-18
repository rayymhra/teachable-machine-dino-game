// const dino = document.getElementById("dino");
// const cactus = document.getElementById("cactus");

// let isJumping = false;
// let gameStarted = false;

// document.addEventListener("keydown", function (e) {
//     if (e.code == "Space") {
//         jump();
//     }
// });

// function jump() {
//     if (isJumping) return;
//     isJumping = true;
//     dino.classList.add("jump");

//     let upInterval = setInterval(() => {
//         if (parseInt(getComputedStyle(dino).bottom) >= 140) {
//             clearInterval(upInterval);

//             let downInterval = setInterval(() => {
//                 if (parseInt(getComputedStyle(dino).bottom) <= 0) {
//                     clearInterval(downInterval);
//                     isJumping = false;
//                     dino.classList.remove("jump");
//                 } else {
//                     dino.style.bottom = parseInt(getComputedStyle(dino).bottom) - 5 + "px";
//                 }
//             }, 20);
//         } else {
//             dino.style.bottom = parseInt(getComputedStyle(dino).bottom) + 4 + "px";
//         }
//     }, 20);
// }



// let cactusLeft = 600;

// function moveCactus() {
//     if (!gameStarted) return;

//     cactusLeft -= 5;

//     if (cactusLeft < -10) cactusLeft = 600;
//     cactus.style.left = cactusLeft + "px";
    
//     const dinoBottom = parseInt(getComputedStyle(dino).bottom);
//     const cactusPosition = cactusLeft;

//     if (cactusPosition > 30 && cactusPosition < 70 && dinoBottom < 30) {
//     dino.classList.add("hit");
//     setTimeout(() => dino.classList.remove("hit"), 400);
//     alert('OHH NOOOOOOOOOOO');
//     clearInterval(gameLoop);
// }

// }


// let gameLoop;

// function startGame() {
//     if (!gameStarted) {
//         gameStarted = true;

//         cactus.style.display = "block";
//         cactus.style.left = "600px";

//         gameLoop = setInterval(moveCactus, 50);
//     }
// }


// let score = 0;

// function moveCactus() {
//     if (!gameStarted) return;

//     cactusLeft -= 5;

//     if (cactusLeft < -10) {
//         cactusLeft = 600;
//         score++;
//         document.getElementById("score").textContent = "Score: " + score;
//     }
    
//     cactus.style.left = cactusLeft + "px";

//     const dinoBottom = parseInt(getComputedStyle(dino).bottom);
//     const cactusPosition = cactusLeft;

//     if (cactusPosition > 30 && cactusPosition < 70 && dinoBottom < 30) {
//         dino.classList.add("hit");
//         setTimeout(() => dino.classList.remove("hit"), 400);
//         alert('OHH NOOOOOOOOOOO Chi Cheng caught our Wei Wei~');
//         clearInterval(gameLoop);
//     }
// }




const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const fxLayer = document.getElementById("fx-layer");
const scoreEl = document.getElementById("score");

const startOverlay = document.getElementById("start-overlay");
const startBtn = document.getElementById("start-btn");
const countdownEl = document.getElementById("countdown");

let isJumping = false;
let gameStarted = false;
let score = 0;
let gameLoop;
let cactusLeft = 600;

// Speech bubble helper
function showBubble(id, text, duration = 1500) {
  const bubble = document.getElementById(id);
  if (!bubble) return;

  bubble.textContent = text;
  bubble.classList.remove("d-none");

  setTimeout(() => {
    bubble.classList.add("d-none");
  }, duration);
}


// Event listeners
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    jump();
  }
});

startBtn.addEventListener("click", () => beginCountdownThenStart());

function beginCountdownThenStart() {
  let t = 3;
  countdownEl.classList.remove("d-none");
  countdownEl.textContent = t;
  startBtn.disabled = true;

  const tick = setInterval(() => {
    t--;
    if (t > 0) {
      countdownEl.textContent = t;
    } else {
      clearInterval(tick);
      startOverlay.style.display = "none";
      countdownEl.classList.add("d-none");
      startGame();
    }
  }, 800);
}

function startGame() {
  if (gameStarted) return;
  gameStarted = true;

  score = 0;
  scoreEl.textContent = "Score: 0";
  cactusLeft = 600;
  cactus.style.left = "600px";
  cactus.style.display = "block";

  // little story moment
  showBubble("kiyo-bubble", "Run!!", 1800);

  gameLoop = setInterval(moveCactus, 50);
}

function createSparkles(x, y, count = 6) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.style.left = `${x + (Math.random() * 30 - 15)}px`;
    s.style.top = `${y + (Math.random() * 14 - 7)}px`;
    fxLayer.appendChild(s);
    setTimeout(() => s.remove(), 720);
  }
}

function jump() {
  if (isJumping) return;
  isJumping = true;

  dino.classList.add("jump");

  // Sparkles
  const dinoRect = dino.getBoundingClientRect();
  const gameRect = dino.parentElement.getBoundingClientRect();
  createSparkles(
    dinoRect.left - gameRect.left + 18,
    dinoRect.bottom - gameRect.top - 10,
    8
  );

  // cute bubble
  showBubble("kiyo-bubble", "Eeep!!", 1000);

  let upInterval = setInterval(() => {
    if (parseInt(getComputedStyle(dino).bottom) >= 140) {
      clearInterval(upInterval);

      let downInterval = setInterval(() => {
        const bottomNow = parseInt(getComputedStyle(dino).bottom);
        if (bottomNow <= 0) {
          clearInterval(downInterval);
          isJumping = false;
          dino.classList.remove("jump");
        } else {
          dino.style.bottom = bottomNow - 5 + "px";
        }
      }, 20);
    } else {
      const bottomNow = parseInt(getComputedStyle(dino).bottom);
      dino.style.bottom = bottomNow + 5 + "px";
    }
  }, 18);
}

function moveCactus() {
  if (!gameStarted) return;

  cactusLeft -= 8;
  if (cactusLeft < -10) {
    cactusLeft = 600;
    score++;
    scoreEl.textContent = "Score: " + score;

    // Chi Cheng teases when missed
    showBubble("mori-bubble", "Missed my snake? 🐍", 1300);
  }
  cactus.style.left = cactusLeft + "px";

  const dinoBottom = parseInt(getComputedStyle(dino).bottom);
  const cactusPos = cactusLeft;

  if (cactusPos > 30 && cactusPos < 70 && dinoBottom < 30) {
    dino.classList.add("hit");
    setTimeout(() => dino.classList.remove("hit"), 400);

    clearInterval(gameLoop);
    gameStarted = false;

    // Both react
    showBubble("mori-bubble", "Gotcha! 🐍", 1800);
    showBubble("kiyo-bubble", "Noooo, snakes!!", 2000);

    const modal = document.getElementById("gameOverModal");
    if (modal) {
      document.getElementById("final-score").textContent = `Your score: ${score}`;
      new bootstrap.Modal(modal).show();
    } else {
      alert(`Oh no! Your score: ${score}`);
    }

    dino.style.bottom = "0px";
  }
}


document.getElementById("start-btn").addEventListener("click", () => {
  // Start the game after clicking button
  init();
});

const cameraLoading = document.getElementById("camera-loading");

// async function init() {
//   cameraLoading.style.display = "flex"; // show when starting
//   // ... your webcam setup ...
//   await webcam.play(); // after play succeeds
//   cameraLoading.style.display = "none"; // hide when ready
// }




// Call inside events:
// when game starts -> Kiyo says "Run!!"
// when jumping -> "Eeep!!"
// when hit -> Mori says "Gotcha!"


function resetGame() {
  // Reset character positions
  dino.style.bottom = "0px";
  cactusLeft = 600;
  cactus.style.left = cactusLeft + "px";
  cactus.style.display = "block";

  // Reset score
  score = 0;
  scoreEl.textContent = "Score: 0";

  // Restart game loop
  gameStarted = true;
  gameLoop = setInterval(moveCactus, 50);

  // Kiyo says something when restart
  showBubble("kiyo-bubble", "Here we go again!!", 1600);
}

document.getElementById("play-again").addEventListener("click", resetGame);

function gameOver() {
  isGameOver = true;
  clearInterval(gameLoop);
  document.getElementById("game-over").style.display = "block";
}
