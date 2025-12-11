// Создаем Игрока
var player = { x: 20, y: 20, size: 20 };

// Создаем Стены
var walls = [
    {x: 100, y: 0, width: 10, height: 200, color: 'red'},
    {x: 200, y: 70, width: 10, height: 200, color: 'blue'},
    {x: 300, y: 150, width: 10, height: 120, color: 'green'},
];

// Создаем Движущуюся Цель
var finish = {
    x: 440, y: 20, size: 20,
    speedY: 2, 
    minY: 20, maxY: 230 
};

//  Запуск игры
function startGame() {
    drawEverything();
    // Запускаем таймер, чтобы цель двигалась
    setInterval(gameLoop, 10); 
}

// Функция отрисовки элементов
function drawEverything() {
    var canvas = document.getElementById("gameCanvas");
    var ctx = canvas.getContext("2d");
    
    ctx.clearRect(0, 0, 470, 270); // Очищаем холст
    
    // Рисуем Цель
    ctx.fillStyle = "lightgray"; // Цвет цели
    ctx.fillRect(finish.x, finish.y, finish.size, finish.size);
    
    // Рисуем Игрока
    ctx.fillStyle = "blue"; // Цвет игрока
    ctx.fillRect(player.x, player.y, player.size, player.size);
    
    // Рисуем Стены
    for (var i = 0; i < walls.length; i++) {
        var wall = walls[i];
        ctx.fillStyle = wall.color; // Цвет стены
        ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
    }
}


// Функция движения и проверки
function move(direction) {
    if (direction === 'right') player.x += 10;
    else if (direction === 'left') player.x -= 10;
    else if (direction === 'up') player.y -= 10;
    else if (direction === 'down') player.y += 10;

    // Проверяем столкновения со стенами
    for (var i = 0; i < walls.length; i++) {
        var wall = walls[i];
        if (player.x < wall.x + wall.width &&
            player.x + player.size > wall.x &&
            player.y < wall.y + wall.height &&
            player.y + player.size > wall.y) {
            
            alert("Столкновение!");
            player.x = 20;
            player.y = 20;
            break; // Останавливаем проверку
        }
    }
    // Проверяем победу
    checkWin(); 
    
    drawEverything();
}

//  Цикл для анимации
function gameLoop() {

    // 1. Двигаем цель
    finish.y += finish.speedY; // Двигаем цель по вертикали
    
    // 2. Проверяем границы цели
    if (finish.y >= finish.maxY || finish.y <= finish.minY) {
        finish.speedY = finish.speedY * -1; // Меняем направление
    }
    
    // 3. Проверяем победу (т.к. цель только что сдвинулась)
    checkWin();
    
    // 4. Перерисовываем
    drawEverything();
}

// Проверка победы
function checkWin() {
    // Проверяем пересечение игрока с движущейся целью
     if (
         player.x < finish.x + finish.size &&
         player.x + player.size > finish.x &&
         player.y < finish.y + finish.size &&
         player.y + player.size > finish.y
    ) {
        alert("Победа! Ты поймал движущуюся цель!");
        player.x = 20;
        player.y = 20;
    }
}
// Обработчик нажатий клавиш
document.onkeydown = e => move(
    e.key === "ArrowRight" ? "right" :
    e.key === "ArrowLeft"  ? "left"  :
    e.key === "ArrowUp"    ? "up"    :
    e.key === "ArrowDown"  ? "down"  : ""
);
