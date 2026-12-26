const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const tileSize = 24;
const rows = 20;
const cols = 20;
let playerRow = 13;
let playerCol = 12;
let playerX = playerCol * tileSize;
let playerY = playerRow * tileSize;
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
//collectibles
let gems = [];
let monsters = [
{ 
name: "Candy Corn",
row: 11,
col:10,
color: "#FF6F00"
},
{
name: "Whiskers",
row: 11,
col: 11,
color: "rgb(41, 35, 33)"
},
{
name: " Candlefang",
row: 11,
col: 12,
color: "#FFB07C"
},
{
name:"Toodstool",
row: 11,
col: 13,
color: "rgb(75, 83, 32)"
}
];
let candyCornImg = new Image();
candyCornImg.src = "assets/candycorn.png";
let whiskersImg = new Image();
whiskersImg.src = "assets/whiskers.png";
let candleFangImg = new Image();
candleFangImg.src = "assets/candlefang.png";
let toodStoolImg = new Image();
toodStoolImg.src = "assets/toodstool.png";
let weaponImg = new Image();
weaponImg.src = "assets/weapon.png";
let weaponRow = 1;
let weaponCol = 18;
let weaponAvailable = true;
let hasWeapon = false;
monsters[0].image = candyCornImg;
monsters[1].image = whiskersImg;
monsters[2].image = candleFangImg;
monsters[3].image = toodStoolImg;
let score = 0;
let level = 1;
let timeimit = 60;
let timeLeft = 60;
let elapsedTime = 0;
let playerSpeed = tileSize / 100;
let monsterSpeed = playerSpeed * 0.45;
let detectionRange = 5;
let escapeRange = 7;
let gameStarted = false;
let gameOver = false;
let caughtBy = null;
let randomMonsterIndex = Math.floor(Math.random() * monsters.length);
for( let monster of monsters) {
monster.x = monster.col * tileSize;
monster.y = monster.row * tileSize;
monster.spawnRow = monster.row;
monster.spawnCol = monster.col;
monster.active = true;
monster.rowDirection = 0
monster.colDirection = 0
monster.isChasing = false;
}
const directions = [
    {row: -1, col: 0},
    {row: 1, col: 0},
    {row: 0, col: -1},
    {row: 0, col: 1}
 ];
let scoreDisplay = document.getElementById("score");
let timerDisplay = document.getElementById("timer");
let startScreen = document.getElementById("startScreen");
let playButton = document.getElementById("playButton");
let menuActive = true;
let loadingScreen = document.getElementById("loadingScreen");
let loadingProgress = document.getElementById("loadingProgress");
let loadingPercent = document.getElementById("loadingPercent");
let progress = 0;
startScreen.style.display = "none";
loadingScreen.hidden = false;
loadingScreen.style.display = "flex";
progress = 0;

let loadingInterval = setInterval(function() {
    progress++;

    loadingProgress.style.width = progress + "%";
    loadingPercent.textContent = progress + "%";

    if (progress >= 100) {
        clearInterval(loadingInterval);
        loadingScreen.style.display = "none";
        startScreen.style.display = "flex";
      }
   }, 30);

playButton.addEventListener("click", function() {
    startScreen.style.display = "none";
    menuActive = false;
});
let defeatScrean = document.getElementById ("defeatScreen");
let defeatMonster = document.getElementById ("defeatMonster");
let defeatMessage = document.getElementById ("defeatMessage");
let finalScore = document.getElementById ("finalScore");
let finalLevel = document.getElementById ("finalLevel");
let restartButton = document.getElementById ("restartButton");
let victoryScreen = document.getElementById ("victoryScreen");
let victryScore = document.getElementById ("victoryScore");
let victoryLevel = document.getElementById ("victoryLevel");
 function placeGems() {
    let gemPositions = [
        [1,5],[1,6],[1,7],[1,8],[1,9],
        [1,10],[1,11],[1,12],[1,13],[1,14],
        [1,15],[1,16],[1,17],[1,18],[2,5],

        [4,1],[4,2],[4,3],[5,1],[5,2],
        [5,3],[6,1],[6,2],[6,3],[8,1],
        [8,2],[8,3],[8,4],[8,5],[9,1],

        [3,17],[3,18],[4,17],[4,18],[5,17],
        [5,18],[6,17],[6,18],[7,17],[8,17],
        [8,18],[9,17],[9,18],[10,17],[10,18],

        [17,1],[17,2],[17,3],[17,4],[17,5],
        [17,6],[17,7],[18,1],[18,2],[18,10],
        [18,11],[18,12],[18,13],[18,14],[18,15],
    ];
    for (let position of gemPositions) {
        let row = position[0];
        let col = position[1];
        if (maze[row][col] === 0) {
gems.push ({row: row, col: col});
        }
    }
 }
 placeGems();
 console.log(gems);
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
for (let gem of gems) {
    let gemX = gem.col * tileSize + tileSize / 2;
    let gemY = gem.row * tileSize + tileSize / 2;
    ctx.beginPath();
    ctx.arc(gemX, gemY, 2, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
}
if (weaponAvailable === true) {
ctx.drawImage(weaponImg, weaponCol * tileSize, weaponRow * tileSize, tileSize, tileSize);
}
for (let monster of monsters) {
 if (monster.active === false) {
    continue;
 }
  let monsterX = monster.x;
  let monsterY = monster.y;
  ctx.drawImage(monster.image, monsterX, monsterY, tileSize, tileSize,);
}
ctx.fillStyle = "yellow";
ctx.fillRect(playerX, playerY, tileSize, tileSize);
if (hasWeapon === true) {
    ctx.drawImage(weaponImg, playerX * tileSize / 2, playerY, tileSize / 2, tileSize / 2);
}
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
    keysPressed.add(event.key);
    if (menuActive === true) {
        return;
    }
});
function getPathDistance (startRow, startCol) {
        let queue = [{row: startRow, col: startCol, distance: 0}];
        let visited = new Set();
        visited.add(startRow + "," + startCol);
        while (queue.length > 0) {
let current = queue.shift();
if (current.row === playerRow && current.col === playerCol)
    return current.distance;
for (let direction of directions) {
    let nextRow = current.row + direction.row;
    let nextCol = current.col + direction.col;
    if (!canMove(nextRow, nextCol)) {
    continue;
    }
    let tileKey = nextRow + "," + nextCol;
    if (visited.has(tileKey)) {
    continue;
    }
    visited.add(tileKey);
    queue.push({
        row: nextRow,
        col: nextCol,
        distance: current.distance + 1
    })
      }
    }
return Infinity;
}
function getPlayerDistance (monster) {
let rowDistance = Math.abs(playerRow - monster.row);
let colDistance = Math.abs(playerCol - monster.col);
return rowDistance + colDistance;
}
function getValidDirections(monster) {
    let validDirections = [];
    for (let direction of directions) {
        let nextRow = monster.row + direction.row;
        let nextCol = monster.col + direction.col;
        if (canMove(nextRow, nextCol)) {
            validDirections.push(direction);
         }
   }
return validDirections;
}
function getChaseDirection(monster, available) {
let bestDirection = null
let shortestDistance = Infinity
for (let direction of available) {
let nextRow = monster.row + direction.row;
let nextCol = monster.col + direction.col;
let distance = getPathDistance(nextRow, nextCol);
if (distance < shortestDistance) {
    shortestDistance =distance;
    bestDirection = direction;
}
}
return bestDirection;
}
function chooseMonsterDirection(monster) {
    let available = getValidDirections(monster);
    

    let playerDistance = getPlayerDistance(monster);
    let playerNearby = playerDistance <= detectionRange;
    let canChase = monster !== monsters[randomMonsterIndex];
    let keepChasing = monster.isChasing && playerDistance <= escapeRange;
    let shouldChase = (playerNearby || keepChasing) && canChase;
    monster.isChasing = shouldChase;
    if (available.length === 0) {
        monster.rowDirection = 0;
        monster.colDirection = 0;
        return;
    }
    if (shouldChase) {
        let chaseDirection = getChaseDirection(monster, available);

        if (chaseDirection !== null) {
            monster.rowDirection = chaseDirection.row;
            monster.colDirection = chaseDirection.col;
            return;
        }
    }

    let forwardDirections = [];
for (let direction of available) {
let isReverse = (direction.row === -monster.rowDirection && direction.col === -monster.colDirection);
if  (!isReverse) {
    forwardDirections.push(direction);
}
}
if (forwardDirections.length > 0) {
    available = forwardDirections;
}
    let randomIndex = Math.floor(Math.random() * available.length);
    let chosenDirection = available[randomIndex];
    monster.rowDirection = chosenDirection.row
    monster.colDirection = chosenDirection.col
}
function updateMonsters (deltaTime) {
for (let monster of monsters) {
    if (monster.active === false) {
        continue;
    }
    let distance = monsterSpeed * deltaTime;
    if (monster.x === monster.col * tileSize && monster.y === monster.row * tileSize) {
        chooseMonsterDirection(monster);
    monster.row += monster.rowDirection;
    monster.col += monster.colDirection;

    }
    let targetX = monster.col * tileSize
    let targetY = monster.row * tileSize
    if (monster.x < targetX) {
    monster.x = Math.min(monster.x + distance, targetX);
    }
    else if (monster.x > targetX) {
        monster.x = Math.max(monster.x - distance, targetX);
    }
    if (monster.y < targetY) {
        monster.y = Math.min(monster.y + distance, targetY);
    }
    else if (monster.y > targetY) {
        monster.y = Math.max (monster.y - distance, targetY);
    }
  }
}
restartButton.addEventListener("click", function() {
    location.reload();
});
nextLevelButton.addEventListener("click", function() {
    nextLevel();
});
function nextLevel() {
if (level >= 3) {
    location.reload();
    return;
}
    level++;
    playerRow = 13;
    playerCol = 12;
   playerX = playerCol * tileSize;
   playerY = playerRow * tileSize;
   gameStarted = false;
   gameOver = false;
   caughtBy = null;
   weaponAvailable = true;
   hasWeapon = false;
   keysPressed.clear();
   for (let monster of monsters) {
    monster.row = monster.spawnRow;
    monster.col = monster.spawnCol;
    monster.active = true;
    monster.x = monster.col * tileSize;
    monster.y = monster.row * tileSize;
    monster.rowDirection = 0;
    monster.colDirection = 0;
    monster.isChasing = false;
   }
 if (level === 2) {
    monsterSpeed = playerSpeed * 0.50;
    timeLimit = 50;
 }
 else if (level === 3) {
    monsterSpeed = playerSpeed * 0.55;
    timeLimit = 45;
 }
 timeLeft = timeLimit;
 elapsedTime = 0;
 timerDisplay.textContent = timeLeft;
 console.log("Level:", level, "Time Limit:", timeLimit, "Time Left:", timeLeft);
   gems.length = 0;
   placeGems();
   victoryScreen.hidden = true;
   defeatScreen.hidden = true;
   canvas.hidden = false;
   lastTime = performance.now();
   drawGame();
   requestAnimationFrame(animate);
}
function showDefeatScreen () {
if (timeLeft === 0) {
    defeatMessage.hidden = true;
    defeatMonster.textcontent = "Time's Up!";
}
else {
    defeatMonster.hidden = false;
    defeatMonster.src = caughtBy.image.src;
    defeatMessage.textContent = caughtBy.name + "caught you!";
}
finalScore.textContent = "Score: " + score;
finalLevel.textContent = "Level: " + level;
canvas.hidden = true;
defeatScreen.hidden = false;
}
function showVictoryScreen() {
    victoryScore.textContent = "Score: " + score;
    victoryLevel.textContent = "Level: " + level;
    victoryScreen.hidden = false;
    if (level === 3) {
      nextLevelButton.textContent = "Play Again!";
    }
}
function checkCollision () {
    for (let monster of monsters) {
        if (monster.active === false) {
            continue;
        }
        let distanceX = Math.abs(playerX - monster.x);
        let distanceY = Math.abs(playerY - monster.y);
      if (distanceX < tileSize && distanceY < tileSize) {
        if (hasWeapon === true) {
            monster.active = false;
            hasWeapon = false;
            return;
        }
        caughtBy = monster;
        gameOver = true;
        return;
      }
    }
}
function collectGem() {
    for (let i = 0; i < gems.length; i++) {
        if (gems[i].row === playerRow && gems[i].col === playerCol) {
            gems.splice(i, 1);
            score = score+ 3;
            scoreDisplay.textContent = score;
            if (gems.length === 0) {
                console.log("U DID IT!");
            }
            break;
        }
    }
}
function updateTimer(deltaTime) {
    if (timeLeft <= 0) {
        return;
    }

    elapsedTime += deltaTime;

    if (elapsedTime >= 1000) {
        timeLeft--;
        elapsedTime -= 1000;
        timerDisplay.textContent = timeLeft;
        if (timeLeft === 0) {
            gameOver = true;
        }
    }
}
function collectWeapon() {
    if(weaponAvailable === true &&
        playerRow === weaponRow &&
        playerCol === weaponCol) {
            weaponAvailable = false;
            hasWeapon = true;
        }
}
function checkPortal(key) {
if (playerRow === 10 && playerCol === 0 && key === "ArrowLeft") {
    playerCol = 19;
playerX = playerCol * tileSize;
return true;
}
else if ( playerRow === 10 && playerCol === 19 && key === "ArrowRight"){
    playerCol = 0;
    playerX = playerCol * tileSize;
    return true;
}
else if ( playerRow === 0 && playerCol === 10 && key === "ArrowUp") {
    playerRow = 19;
    playerY = playerRow * tileSize;
    return true;
}
else if (playerRow === 19 && playerCol === 10 && key === "ArrowDown") {
    playerRow = 0;
    playerY = playerRow * tileSize;
    return true;
}
return false;
}
function movePlayer() {
    for (const key of [...keysPressed].reverse()) {
    if ( checkPortal(key)) break;
    if (key === ("ArrowUp") && canMove(playerRow - 1, playerCol)) {
        playerRow--;
        drawGame();
        gameStarted = true;
        break;
    }
    else if (key === ("ArrowDown") && canMove(playerRow + 1, playerCol)) {
        playerRow++;
        drawGame();
        gameStarted = true;
        break;
    }

else if (key === ("ArrowLeft") && canMove  (playerRow,playerCol - 1)) {
    playerCol--;
    drawGame();
    gameStarted = true;
    break;
}
else if (key === ("ArrowRight") && canMove (playerRow, playerCol + 1)) {
    playerCol++;
    drawGame();
    gameStarted = true;
    break;
}
}
}
document.addEventListener("keyup", function(event) {
    keysPressed.delete(event.key);
});
let lastTime = 0;
function animate(currentTime) {
    const deltaTime = Math.min(currentTime - lastTime, 50);
    lastTime = currentTime;
  
     if (playerX === playerCol * tileSize &&
        playerY === playerRow * tileSize) {
            movePlayer();
        }

updatePlayerPosition(deltaTime); 
if (gameStarted === true) {
updateTimer(deltaTime);
updateMonsters(deltaTime);
checkCollision();
}

if (gameOver === true) {
    drawGame();
    showDefeatScreen();
    return;
}
if (playerX === playerCol * tileSize &&
    playerY === playerRow * tileSize) {
        collectGem();
        collectWeapon();
    }
if (gems.length === 0) {
    showVictoryScreen();
    drawGame();
    return;
}
    drawGame();
    requestAnimationFrame(animate);
}
function updatePlayerPosition(deltaTime) {
    const targetX = playerCol * tileSize;
    const targetY = playerRow * tileSize; 
    const distance = (tileSize / 100) * deltaTime;

    if (playerX < targetX) {
        playerX = Math.min(playerX + distance, targetX);
  }
 else if (playerX > targetX) {
          playerX = Math.max(playerX - distance, targetX);
} 
if (playerY < targetY) {
    playerY = Math.min(playerY + distance, targetY);
  }
  else if (playerY > targetY) {
    playerY = Math.max(playerY - distance, targetY);
  }
}
requestAnimationFrame(animate);