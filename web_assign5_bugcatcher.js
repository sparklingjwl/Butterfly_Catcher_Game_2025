// HTML Structure
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('scoreDisplay');
const resetSpeedButton = document.getElementById('resetSpeedButton');
const resetScoreButton = document.getElementById('resetScoreButton');

// Game Variables
let score = 0;
const initialInterval = 1000;
const minimumInterval = 200;
let currentInterval = initialInterval;
let moveBugInterval;
let bugX = 0;
let bugY = 0;
const bugSize = 100;
const bugImage = new Image();
bugImage.src = './bluebutterfly2.png';
const backgroundImage = new Image();
backgroundImage.src = './leafdew.jpg';
let bugClicked = false; // Flag to track if the bug has been clicked

// Update the score display
function updateScore() {
  scoreDisplay.textContent = `Score: ${score}`;
}

// Move the bug to a random position within the game area
function moveBug() {
  const maxX = canvas.width - bugSize;
  const maxY = canvas.height - bugSize;
  
  bugX = Math.floor(Math.random() * maxX);
  bugY = Math.floor(Math.random() * maxY);
  
  bugClicked = false; // Reset the flag when the bug moves
  drawGame();
}

// Draw the game elements on the canvas
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
  ctx.drawImage(bugImage, bugX, bugY, bugSize, bugSize);
}

// Start moving the bug at the current interval
function startMovingBug() {
  clearInterval(moveBugInterval);
  moveBugInterval = setInterval(moveBug, currentInterval);
}

// Event listener for clicking the bug
canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  
  if (!bugClicked && x >= bugX && x <= bugX + bugSize && y >= bugY && y <= bugY + bugSize) {
    bugClicked = true; // Set the flag to prevent multiple clicks
    score++;
    updateScore();
    
    currentInterval = Math.max(minimumInterval, currentInterval - 100); // Minimum interval to avoid impossible speed
    startMovingBug();
  }
});

// Event listener for resetting the speed
resetSpeedButton.addEventListener('click', () => {
  currentInterval = initialInterval;
  startMovingBug();
});

// Event listener for resetting the score
resetScoreButton.addEventListener('click', () => {
  score = 0;
  updateScore();
});

// Initialize Game
function initializeGame() {
  // Set canvas size first, before loading images
  canvas.width = 800;
  canvas.height = 600;
  updateScore();

  let imagesLoaded = 0;
  function checkImagesLoaded() {
    imagesLoaded++;
    if (imagesLoaded === 2) { // Both images are loaded
      moveBug(); // Set the bug's initial position
      startMovingBug();
      drawGame(); // Render the game
    }
  }

  backgroundImage.onload = checkImagesLoaded;
  bugImage.onload = checkImagesLoaded;
}
initializeGame();