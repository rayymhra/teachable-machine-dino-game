const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

let isJumping = false;
let gameStarted = false;

document.addEventListener("keydown", function (e) {
    if (e.code == "Space") {
        jump();
    }
});

function jump() {
    if (isJumping) return;
    isJumping = true;
    dino.classList.add("jump");

    let upInterval = setInterval(() => {
        if (parseInt(getComputedStyle(dino).bottom) >= 140) {
            clearInterval(upInterval);

            let downInterval = setInterval(() => {
                if (parseInt(getComputedStyle(dino).bottom) <= 0) {
                    clearInterval(downInterval);
                    isJumping = false;
                    dino.classList.remove("jump");
                } else {
                    dino.style.bottom = parseInt(getComputedStyle(dino).bottom) - 5 + "px";
                }
            }, 20);
        } else {
            dino.style.bottom = parseInt(getComputedStyle(dino).bottom) + 4 + "px";
        }
    }, 20);
}



// gerak kaktus
let cactusLeft = 600;

function moveCactus() {
    if (!gameStarted) return;

    cactusLeft -= 5;

    if (cactusLeft < -10) cactusLeft = 600;
    cactus.style.left = cactusLeft + "px";
    
    // deteksi tabrakan
    const dinoBottom = parseInt(getComputedStyle(dino).bottom);
    const cactusPosition = cactusLeft;

    if (cactusPosition > 30 && cactusPosition < 70 && dinoBottom < 30) {
    dino.classList.add("hit");
    setTimeout(() => dino.classList.remove("hit"), 400);
    alert('OHH NOOOOOOOOOOO');
    clearInterval(gameLoop);
}

}

// const gameLoop = setInterval(moveCactus, 50);

let gameLoop;

function startGame() {
    if (!gameStarted) {
        gameStarted = true;

        cactus.style.display = "block";
        cactus.style.left = "600px";

        gameLoop = setInterval(moveCactus, 50);
    }
}


let score = 0;

function moveCactus() {
    if (!gameStarted) return;

    cactusLeft -= 5;

    if (cactusLeft < -10) {
        cactusLeft = 600;
        score++;
        document.getElementById("score").textContent = "Score: " + score;
    }
    
    cactus.style.left = cactusLeft + "px";

    const dinoBottom = parseInt(getComputedStyle(dino).bottom);
    const cactusPosition = cactusLeft;

    if (cactusPosition > 30 && cactusPosition < 70 && dinoBottom < 30) {
        dino.classList.add("hit");
        setTimeout(() => dino.classList.remove("hit"), 400);
        alert('OHH NOOOOOOOOOOO Chi Cheng caught our Wei Wei~');
        clearInterval(gameLoop);
    }
}
