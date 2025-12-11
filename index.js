// ШАГ 1 — Загружаем картинки
var imgPlayer = new Image(); imgPlayer.src = "marioo.png";
var imgCoin   = new Image(); imgCoin.src   = "coin.png";
var imgBg     = new Image(); imgBg.src     = "background.png";

// ШАГ 2 — Загружаем звуки (только события)
var hit = new Audio("hit.mp3");
var win = new Audio("win.mp3");

// Игрок
var player = { x: 20, y: 20, size: 40 }; // Поменял размер игрока

// Стены 
var walls = [
    {x: 100, y: 0, width: 10, height: 200, color: 'red'},
    {x: 200, y: 70, width: 10, height: 200, color: 'blue'},
    {x: 300, y: 150, width: 10, height: 120, color: 'green'},
];

// Цель
var finish = { x: 420, y: 20, size: 40, speedY: 2, minY: 20, maxY: 230 };

// Старт
function startGame() {
  setInterval(gameLoop, 10);
  drawEverything();
}

// ШАГ 4 — Отрисовываем фон, игрока, цель, стены
function drawEverything() {
  var canvas = gameCanvas;
  var ctx = canvas.getContext("2d");

  // Рисуем фон, цель, игрока. Удаляем прежнийий код отрисовки игрока и цели
  ctx.drawImage(imgBg, 0, 0, canvas.width, canvas.height); // фон
  ctx.drawImage(imgCoin, finish.x, finish.y, finish.size, finish.size); // цель
  ctx.drawImage(imgPlayer, player.x, player.y, player.size, player.size); // игрок

    // Рисуем Стены (оставляем блок)
    for (var i = 0; i < walls.length; i++) {
        var wall = walls[i];
        ctx.fillStyle = wall.color; // Цвет стены
        ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
    }
}

// Движение игрока
function move(d) {
  if (d === 'right') player.x += 10;
  if (d === 'left')  player.x -= 10;
  if (d === 'up')    player.y -= 10;
  if (d === 'down')  player.y += 10;

  // ШАГ 5 — границы холста  -- новое пишем
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.size > 470) player.x = 470 - player.size;
  if (player.y + player.size > 270) player.y = 270 - player.size;

  // Сразу после шага 5
  // ШАГ 6 — проверяем столкновение со стеной
  for (var w of walls) {
    if (player.x < w.x + w.width &&
        player.x + player.size > w.x &&
        player.y < w.y + w.height &&
        player.y + player.size > w.y) {

      hit.play();                  // звук удара -- добавить 
      alert("Столкновение!");
      player.x = 20; player.y = 20;
      break;
    }
  }

  checkWin();
  drawEverything();
}

// Движение цели
function gameLoop() {
  finish.y += finish.speedY;
  if (finish.y >= finish.maxY || finish.y <= finish.minY)
      finish.speedY *= -1;

  checkWin();
  drawEverything();
}

// ШАГ 7 — проверка победы
function checkWin() {
  if (
    player.x < finish.x + finish.size &&
    player.x + player.size > finish.x &&
    player.y < finish.y + finish.size &&
    player.y + player.size > finish.y
  ) {
    win.play();                  // звук победы
    alert("Победа!");
    player.x = 20; player.y = 20;
  }
}

// управление клавиатурой
document.onkeydown = e => move(
  e.key === "ArrowRight" ? "right" :
  e.key === "ArrowLeft"  ? "left"  :
  e.key === "ArrowUp"    ? "up"    :
  e.key === "ArrowDown"  ? "down"  : ""
);
