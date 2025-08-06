const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

let isJumping = false;
let model, webcam, maxPredictions;

// Teachable Machine Model URL
const modelURL = "./model/model.json";
const metadataURL = "./model/metadata.json";

async function init() {
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    webcam = new tmImage.Webcam(200, 200, true); // width, height, flip
    await webcam.setup();
    await webcam.play();
    window.requestAnimationFrame(loop);

    document.body.appendChild(webcam.canvas);
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const prediction = await model.predict(webcam.canvas);
    const openHand = prediction.find(p => p.className === "jump");

    if (openHand && openHand.probability > 0.9) {
        jump();
    }
}

function jump() {
    if (isJumping) return;
    isJumping = true;

    let upInterval = setInterval(() => {
        let bottom = parseInt(getComputedStyle(dino).bottom);
        if (bottom >= 100) {
            clearInterval(upInterval);
            let downInterval = setInterval(() => {
                bottom = parseInt(getComputedStyle(dino).bottom);
                if (bottom <= 0) {
                    clearInterval(downInterval);
                    isJumping = false;
                } else {
                    dino.style.bottom = bottom - 5 + "px";
                }
            }, 20);
        } else {
            dino.style.bottom = bottom + 5 + "px";
        }
    }, 20);
}

// Start everything
window.addEventListener("load", init);
