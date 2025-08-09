let videoElement;
let camera;
let labelContainer;
let handOpen = false;

async function init() {
    // Setup webcam video
    videoElement = document.createElement('video');
    videoElement.classList.add('input_video');
    document.getElementById("webcam-container").appendChild(videoElement);

    labelContainer = document.getElementById("label-container");

    const hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5
    });

    hands.onResults(onResults);

    camera = new Camera(videoElement, {
        onFrame: async () => {
            await hands.send({ image: videoElement });
        },
        width: 200,
        height: 200
    });
    camera.start();

    // Wait 3 seconds before starting
    setTimeout(() => {
        startGame();
    }, 3000);
}


function onResults(results) {
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        let landmarks = results.multiHandLandmarks[0];

        // Example check: distance between index fingertip (8) and base of index finger (5)
        let tip = landmarks[8];
        let base = landmarks[5];
        let distance = Math.sqrt(
            Math.pow(tip.x - base.x, 2) +
            Math.pow(tip.y - base.y, 2)
        );

        // Open if distance above threshold (adjust if needed)
        handOpen = distance > 0.1;

        labelContainer.innerHTML = handOpen ? "Hand: OPEN" : "Hand: CLOSED";

        if (handOpen) {
            jump();
        }
    } else {
        labelContainer.innerHTML = "No hand detected";
    }
}
