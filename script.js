const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const tileSize = 24;
const rows = 20;
const cols = 20;
let playerRow = 13;
let playerCol = 12;
const maze = [ 
               [1,1,1,1,1,1,1,1,1,1,5,1,1,1,1,1,1,1,1,1],
               [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
               [1,0,0,0,1,0,0,1,1,1,1,1,0,0,1,1,1,1,1,1],
               [1,1,1,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,1],
               [1,0,0,0,1,0,1,0,0,1,0,0,1,1,0,0,1,0,0,1],
               [1,0,0,0,1,0,1,0,0,1,0,0,1,1,0,0,1,0,0,1],
               [1,0,0,0,1,0,1,0,0,1,0,0,0,0,0,0,1,0,0,1],
               [1,1,1,1,1,0,1,0,0,0,0,0,0,0,0,0,0,0,1,1],
               [1,0,0,0,0,0,1,0,0,1,1,1,1,1,1,1,1,0,0,1],
               [1,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
               [5,0,0,0,0,0,0,0,0,1,1,1,0,0,1,1,1,0,0,5],
               [1,0,1,1,1,1,1,0,0,1,0,0,0,0,0,0,1,0,0,1],
               [1,0,0,0,0,0,1,0,0,1,1,1,1,1,1,1,1,0,0,1],
               [1,1,1,1,1,0,1,0,0,0,0,0,0,0,0,0,0,0,1,1],
               [1,0,0,0,1,0,1,0,0,1,1,1,1,1,1,1,1,0,0,1],
               [1,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
               [1,1,1,0,1,0,1,0,0,1,0,0,1,1,0,0,1,0,0,1],
               [1,0,0,0,0,0,0,0,1,1,1,0,1,1,0,1,1,1,0,1],
               [1,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,1],
               [1,1,1,1,1,1,1,1,1,1,5,1,1,1,1,1,1,1,1,1]
];
function drawGame() {
    ctx.clearRect (0, 0, canvas.width, canvas.height);

for (let r =0; r < rows; r++) {
    for(let c = 0; c < cols; c++) {
        if (maze[r][c]==1) {
            ctx.fillStyle = "#A855F7";
            ctx.fillRect(c * tileSize, r* tileSize, tileSize, tileSize);
        }
        else if (maze[r][c] ==5) {
            ctx.fillStyle = "#22D3EE";
            ctx.fillRect(c * tileSize, r * tileSize, tileSize, tileSize);
        }
    }
}
ctx.fillStyle = "yellow";
ctx.fillRect(playerCol * tileSize, playerRow * tileSize, tileSize, tileSize);
}
drawGame();
function canMove (row, col) {
    if (row < 0 || row >= rows || col < 0 || col >= cols) {
        return false;
    }
    return maze[row][col] !== 1; 
}
const keysPressed = new Set();
document.addEventListener("keydown", function(event) {
if (event.key==="ArrowUp" && canMove(playerRow - 1, playerCol)) {
    playerRow--;
    drawGame();
}
else if (event.key === "ArrowDown" && canMove (playerRow + 1, playerCol)) {
    playerRow++;
    drawGame();
}
else if (event.key ==="ArrowLeft" && canMove  (playerRow,playerCol - 1)) {
    playerCol--;
    drawGame();
}
else if (event.key === "ArrowRight" && canMove (playerRow, playerCol + 1)) {
    playerCol++;
    drawGame();
}
}); 
