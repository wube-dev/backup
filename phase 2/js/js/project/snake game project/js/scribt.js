// selecting canvas and setting context
const canvas = document.querySelector(".canvas");
// setting context 2d
const ctx = canvas.getContext("2d");
// setting scale size and row and columens means number of pxels or blocks
const scale = 20;
// number of rows and columens
const row = canvas.height / scale;
const columen = canvas.width / scale;
// create snake array and initial position
let snake = [];
// initial position of snake head and random intialization when game starts or refreshed
snake[0] = {
  x: Math.floor(Math.random() * columen) * scale,
  y: Math.floor(Math.random() * columen) * scale,
};
let food = {
  x: Math.floor(Math.random() * columen) * scale,
  y: Math.floor(Math.random() * row) * scale,
};
// initial or default    direction of snake
let d = "right";

document.onkeydown = direction;

function direction(event) {
  let key = event.keyCode;

  if (key == 37 && d != "right") {
    d = "left";
  }
  if (key == 38 && d != "down") {
    d = "up";
  }
  if (key == 39 && d != "left") {
    d = "right";
  }
  if (key == 40 && d != "up") {
    d = "down";
  }
}

// let make illusion of moving snake
const playGame = setInterval(draw, 100);
// this function will draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = "white";
    ctx.strokeStyle = "red";
    ctx.fillRect(snake[i].x, snake[i].y, scale, scale);
    ctx.strokeRect(snake[i].x, snake[i].y, scale, scale);
  }
  // draw the food
  ctx.fillStyle = "yellow";
  ctx.strokeStyle = "red";
  ctx.fillRect(food.x, food.y, scale, scale);
  ctx.strokeRect(food.x, food.y, scale, scale);
  // get current head position
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;
  // Move direction
  if (d === "left") snakeX -= scale;
  if (d === "up") snakeY -= scale;
  if (d === "right") snakeX += scale;
  if (d === "down") snakeY += scale;
  // here we are creating new head and removing tail to make illusion of moving snake
  if (snakeX >= canvas.width) snakeX = 0;
  if (snakeY >= canvas.height) snakeY = 0;
  if (snakeX < 0) snakeX = canvas.width - scale;
  if (snakeY < 0) snakeY = canvas.height - scale;
  if (snakeX == food.x && snakeY == food.y) {
    // Snake eats food
    // 1. Generate new food position
    food = {
      x: Math.floor(Math.random() * columen) * scale,
      y: Math.floor(Math.random() * row) * scale,
    };
    // 2. Do NOT remove tail
  } else {
    // Normal movement, remove tail
    snake.pop();
  }
  // new head position
  let newHead = {
    x: snakeX,
    y: snakeY,
  };
  // ✅ GAME OVER CHECK — does head touch any body?
  for (let i = 1; i < snake.length; i++) {
    if (snakeX === snake[i].x && snakeY === snake[i].y) {
      clearInterval(playGame); // stop the game loop
      alert("💀 Game Over! Press F5 to restart");
      return; // stop execution
    }
  }
  // add new head to snake
  snake.unshift(newHead);
}
