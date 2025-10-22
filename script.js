class SnakeGame {
    constructor() {
        this.boardSize = 20;
        this.gameBoard = document.getElementById('gameBoard');
        this.scoreElement = document.getElementById('score');
        this.gameOverElement = document.getElementById('gameOver');
        this.finalScoreElement = document.getElementById('finalScore');
        this.restartBtn = document.getElementById('restartBtn');
        
        this.snake = [];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.apple = { x: 0, y: 0 };
        this.score = 0;
        this.gameRunning = false;
        this.gameSpeed = 150;
        
        this.init();
    }
    
    init() {
        this.createBoard();
        this.setupEventListeners();
        this.startGame();
    }
    
    createBoard() {
        // Limpiar el tablero
        this.gameBoard.innerHTML = '';
        
        // Crear celdas del tablero
        for (let i = 0; i < this.boardSize * this.boardSize; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            this.gameBoard.appendChild(cell);
        }
    }
    
    setupEventListeners() {
        // Controles del teclado
        document.addEventListener('keydown', (e) => {
            if (!this.gameRunning) return;
            
            switch(e.key) {
                case 'ArrowUp':
                    if (this.direction.y === 0) {
                        this.nextDirection = { x: 0, y: -1 };
                    }
                    break;
                case 'ArrowDown':
                    if (this.direction.y === 0) {
                        this.nextDirection = { x: 0, y: 1 };
                    }
                    break;
                case 'ArrowLeft':
                    if (this.direction.x === 0) {
                        this.nextDirection = { x: -1, y: 0 };
                    }
                    break;
                case 'ArrowRight':
                    if (this.direction.x === 0) {
                        this.nextDirection = { x: 1, y: 0 };
                    }
                    break;
            }
            e.preventDefault();
        });
        
        // Botón de reinicio
        this.restartBtn.addEventListener('click', () => {
            this.startGame();
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 }
        ];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        
        this.updateScore();
        this.generateApple();
        this.gameOverElement.style.display = 'none';
        
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        
        setTimeout(() => {
            this.gameLoop();
        }, this.gameSpeed);
    }
    
    update() {
        // Actualizar dirección
        this.direction = { ...this.nextDirection };
        
        // Calcular nueva posición de la cabeza
        const head = { ...this.snake[0] };
        head.x += this.direction.x;
        head.y += this.direction.y;
        
        // Verificar colisiones con las paredes
        if (head.x < 0 || head.x >= this.boardSize || 
            head.y < 0 || head.y >= this.boardSize) {
            this.gameOver();
            return;
        }
        
        // Verificar colisión consigo misma
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver();
            return;
        }
        
        // Agregar nueva cabeza
        this.snake.unshift(head);
        
        // Verificar si comió la manzana
        if (head.x === this.apple.x && head.y === this.apple.y) {
            this.score++;
            this.updateScore();
            this.generateApple();
        } else {
            // Remover cola si no comió
            this.snake.pop();
        }
    }
    
    draw() {
        // Limpiar el tablero
        const cells = this.gameBoard.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.className = 'cell';
        });
        
        // Dibujar serpiente
        this.snake.forEach((segment, index) => {
            const cellIndex = segment.y * this.boardSize + segment.x;
            if (cells[cellIndex]) {
                cells[cellIndex].classList.add('snake-segment');
                if (index === 0) {
                    cells[cellIndex].classList.add('snake-head');
                }
            }
        });
        
        // Dibujar manzana
        const appleIndex = this.apple.y * this.boardSize + this.apple.x;
        if (cells[appleIndex]) {
            cells[appleIndex].classList.add('apple');
        }
    }
    
    generateApple() {
        let newApple;
        do {
            newApple = {
                x: Math.floor(Math.random() * this.boardSize),
                y: Math.floor(Math.random() * this.boardSize)
            };
        } while (this.snake.some(segment => 
            segment.x === newApple.x && segment.y === newApple.y
        ));
        
        this.apple = newApple;
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    gameOver() {
        this.gameRunning = false;
        this.finalScoreElement.textContent = this.score;
        this.gameOverElement.style.display = 'block';
    }
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new SnakeGame();
});
