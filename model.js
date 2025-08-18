// let videoElement;
// let camera;
// let labelContainer;
// let handOpen = false;

// async function init() {
//     // Setup webcam video
//     videoElement = document.createElement('video');
//     videoElement.classList.add('input_video');
//     document.getElementById("webcam-container").appendChild(videoElement);

//     labelContainer = document.getElementById("label-container");

//     const hands = new Hands({
//         locateFile: (file) => {
//             return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
//         }
//     });

//     hands.setOptions({
//         maxNumHands: 1,
//         modelComplexity: 1,
//         minDetectionConfidence: 0.7,
//         minTrackingConfidence: 0.5
//     });

//     hands.onResults(onResults);

//     camera = new Camera(videoElement, {
//         onFrame: async () => {
//             await hands.send({ image: videoElement });
//         },
//         width: 200,
//         height: 200
//     });
//     camera.start();

//     setTimeout(() => {
//         startGame();
//     }, 3000);
// }


// function onResults(results) {
//     if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
//         let landmarks = results.multiHandLandmarks[0];

//         let tip = landmarks[8];
//         let base = landmarks[5];
//         let distance = Math.sqrt(
//             Math.pow(tip.x - base.x, 2) +
//             Math.pow(tip.y - base.y, 2)
//         );

//         handOpen = distance > 0.1;

//         labelContainer.innerHTML = handOpen ? "Hand: OPEN" : "Hand: CLOSED";

//         if (handOpen) {
//             jump();
//         }
//     } else {
//         labelContainer.innerHTML = "No hand detected";
//     }
// }



let videoElement;
let camera;
let labelContainer;
let handOpen = false;

// cache elements for visual feedback
const webcamBox = document.getElementById("webcam-container");
const gestureEmoji = document.getElementById("gesture-indicator");

async function init() {
  const cameraLoading = document.getElementById("camera-loading");
  if (cameraLoading) cameraLoading.style.display = "flex"; // show overlay

  // Setup webcam video
  videoElement = document.createElement('video');
  videoElement.classList.add('input_video');
  document.getElementById("webcam-container").appendChild(videoElement);

  labelContainer = document.getElementById("label-container");

  const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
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

  // Camera is async — wait until it really starts
  camera.start().then(() => {
    if (cameraLoading) cameraLoading.style.display = "none"; // hide overlay
  });
}


function onResults(results) {
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    const landmarks = results.multiHandLandmarks[0];

    // Simple open/closed check by distance index tip(8) to base(5)
    const tip = landmarks[8];
    const base = landmarks[5];
    const dist = Math.hypot(tip.x - base.x, tip.y - base.y);

    handOpen = dist > 0.1;

    // UI feedback
    if (webcamBox) {
      webcamBox.classList.toggle("ok", handOpen);
      webcamBox.classList.toggle("wait", !handOpen);
    }
    if (gestureEmoji) gestureEmoji.textContent = handOpen ? "🖐️" : "✊";
    if (labelContainer) labelContainer.textContent = handOpen ? "Hand: OPEN" : "Hand: CLOSED";

    if (handOpen) jump(); // integrate directly with your game
  } else {
    if (webcamBox) {
      webcamBox.classList.remove("ok");
      webcamBox.classList.add("wait");
    }
    if (gestureEmoji) gestureEmoji.textContent = "❓";
    if (labelContainer) labelContainer.textContent = "No hand detected";
  }
}

