// 像素风贪吃蛇游戏
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('high-score');
        this.finalScoreElement = document.getElementById('final-score');
        this.gameOverElement = document.getElementById('game-over');
        this.startBtn = document.getElementById('start-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.restartBtn = document.getElementById('restart-btn');

        // 游戏配置
        this.gridSize = 20;
        this.tileCount = this.canvas.width / this.gridSize;
        
        // 游戏状态
        this.snake = [{ x: 10, y: 10 }];
        this.food = this.generateFood();
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.highScore = this.getHighScore();
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameStarted = false;

        // 游戏速度
        this.gameSpeed = 150;
        this.lastRenderTime = 0;

        this.initializeEventListeners();
        this.updateDisplay();
        this.drawGame();
    }

    initializeEventListeners() {
        // 键盘控制
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // 按钮事件
        this.startBtn.addEventListener('click', () => this.startGame());
        this.pauseBtn.addEventListener('click', () => this.togglePause());
        this.restartBtn.addEventListener('click', () => this.restartGame());

        // 防止方向键滚动页面
        document.addEventListener('keydown', (e) => {
            if(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
        });
    }

    handleKeyPress(e) {
        if (!this.gameRunning) return;

        const keyPressed = e.code;
        const goingUp = this.dy === -1;
        const goingDown = this.dy === 1;
        const goingLeft = this.dx === -1;
        const goingRight = this.dx === 1;

        // 方向控制 - 防止反向移动
        if ((keyPressed === 'ArrowLeft' || keyPressed === 'KeyA') && !goingRight) {
            this.dx = -1;
            this.dy = 0;
        }
        if ((keyPressed === 'ArrowUp' || keyPressed === 'KeyW') && !goingDown) {
            this.dx = 0;
            this.dy = -1;
        }
        if ((keyPressed === 'ArrowRight' || keyPressed === 'KeyD') && !goingLeft) {
            this.dx = 1;
            this.dy = 0;
        }
        if ((keyPressed === 'ArrowDown' || keyPressed === 'KeyS') && !goingUp) {
            this.dx = 0;
            this.dy = 1;
        }

        // 暂停控制
        if (keyPressed === 'Space') {
            this.togglePause();
        }
    }

    startGame() {
        if (this.gameStarted && !this.gameRunning) {
            this.restartGame();
            return;
        }

        this.gameRunning = true;
        this.gameStarted = true;
        this.gamePaused = false;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        
        // 设置初始方向
        if (this.dx === 0 && this.dy === 0) {
            this.dx = 1;
            this.dy = 0;
        }

        this.gameLoop();
    }

    togglePause() {
        if (!this.gameRunning) return;

        this.gamePaused = !this.gamePaused;
        this.pauseBtn.textContent = this.gamePaused ? '继续' : '暂停';
        
        if (!this.gamePaused) {
            this.gameLoop();
        }
    }

    restartGame() {
        this.snake = [{ x: 10, y: 10 }];
        this.food = this.generateFood();
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameStarted = false;
        
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.pauseBtn.textContent = '暂停';
        this.gameOverElement.classList.add('hidden');
        
        this.updateDisplay();
        this.drawGame();
    }

    gameLoop(currentTime = 0) {
        if (!this.gameRunning || this.gamePaused) return;

        if (currentTime - this.lastRenderTime < this.gameSpeed) {
            requestAnimationFrame((time) => this.gameLoop(time));
            return;
        }

        this.lastRenderTime = currentTime;
        this.update();
        this.drawGame();

        if (this.gameRunning) {
            requestAnimationFrame((time) => this.gameLoop(time));
        }
    }

    update() {
        // 移动蛇头
        const head = { x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy };

        // 检查边界碰撞
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.gameOver();
            return;
        }

        // 检查自身碰撞
        for (let segment of this.snake) {
            if (head.x === segment.x && head.y === segment.y) {
                this.gameOver();
                return;
            }
        }

        this.snake.unshift(head);

        // 检查是否吃到食物
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.food = this.generateFood();
            
            // 增加游戏速度
            if (this.gameSpeed > 80) {
                this.gameSpeed -= 2;
            }
            
            this.updateDisplay();
        } else {
            this.snake.pop();
        }
    }

    generateFood() {
        let newFood;
        do {
            newFood = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        } while (this.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        
        return newFood;
    }

    drawGame() {
        // 清空画布
        this.ctx.fillStyle = '#001100';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制网格（可选）
        this.drawGrid();

        // 绘制蛇
        this.drawSnake();

        // 绘制食物
        this.drawFood();
    }

    drawGrid() {
        this.ctx.strokeStyle = '#003300';
        this.ctx.lineWidth = 1;
        
        for (let i = 0; i <= this.tileCount; i++) {
            // 垂直线
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.gridSize, 0);
            this.ctx.lineTo(i * this.gridSize, this.canvas.height);
            this.ctx.stroke();
            
            // 水平线
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.gridSize);
            this.ctx.lineTo(this.canvas.width, i * this.gridSize);
            this.ctx.stroke();
        }
    }

    drawSnake() {
        this.snake.forEach((segment, index) => {
            const x = segment.x * this.gridSize;
            const y = segment.y * this.gridSize;
            
            if (index === 0) {
                // 蛇头 - 使用渐变和更亮的颜色
                const gradient = this.ctx.createLinearGradient(x, y, x + this.gridSize, y + this.gridSize);
                gradient.addColorStop(0, '#00ff00');
                gradient.addColorStop(1, '#00cc00');
                this.ctx.fillStyle = gradient;
                this.ctx.fillRect(x + 1, y + 1, this.gridSize - 2, this.gridSize - 2);
                
                // 蛇头边框
                this.ctx.strokeStyle = '#00aa00';
                this.ctx.lineWidth = 2;
                this.ctx.strokeRect(x + 1, y + 1, this.gridSize - 2, this.gridSize - 2);
                
                // 蛇眼
                this.ctx.fillStyle = '#003300';
                const eyeSize = 3;
                this.ctx.fillRect(x + 5, y + 5, eyeSize, eyeSize);
                this.ctx.fillRect(x + 12, y + 5, eyeSize, eyeSize);
            } else {
                // 蛇身 - 渐变颜色
                const alpha = 1 - (index * 0.05);
                const intensity = Math.max(0.3, alpha);
                this.ctx.fillStyle = `rgba(0, ${Math.floor(200 * intensity)}, 0, ${alpha})`;
                this.ctx.fillRect(x + 2, y + 2, this.gridSize - 4, this.gridSize - 4);
                
                // 蛇身边框
                this.ctx.strokeStyle = `rgba(0, ${Math.floor(150 * intensity)}, 0, ${alpha})`;
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(x + 2, y + 2, this.gridSize - 4, this.gridSize - 4);
            }
        });
    }

    drawFood() {
        const x = this.food.x * this.gridSize;
        const y = this.food.y * this.gridSize;
        
        // 食物闪烁效果
        const time = Date.now() / 200;
        const intensity = 0.7 + 0.3 * Math.sin(time);
        
        // 食物渐变
        const gradient = this.ctx.createRadialGradient(
            x + this.gridSize / 2, y + this.gridSize / 2, 0,
            x + this.gridSize / 2, y + this.gridSize / 2, this.gridSize / 2
        );
        gradient.addColorStop(0, `rgba(255, ${Math.floor(100 * intensity)}, 0, 1)`);
        gradient.addColorStop(1, `rgba(200, ${Math.floor(50 * intensity)}, 0, 0.8)`);
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 2, y + 2, this.gridSize - 4, this.gridSize - 4);
        
        // 食物边框
        this.ctx.strokeStyle = '#ff6600';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x + 2, y + 2, this.gridSize - 4, this.gridSize - 4);
        
        // 食物光点
        this.ctx.fillStyle = '#ffff00';
        this.ctx.fillRect(x + 6, y + 6, 2, 2);
    }

    updateDisplay() {
        this.scoreElement.textContent = this.score;
        this.highScoreElement.textContent = this.highScore;
    }

    gameOver() {
        this.gameRunning = false;
        this.gameStarted = false;
        
        // 更新最高分
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.setHighScore(this.highScore);
            this.updateDisplay();
        }
        
        this.finalScoreElement.textContent = this.score;
        this.gameOverElement.classList.remove('hidden');
        
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.pauseBtn.textContent = '暂停';
    }

    getHighScore() {
        return parseInt(localStorage.getItem('snakeHighScore')) || 0;
    }

    setHighScore(score) {
        localStorage.setItem('snakeHighScore', score.toString());
    }
}

// 音效管理器（简单版本）
class SoundManager {
    constructor() {
        this.audioContext = null;
        this.initAudio();
    }

    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    }

    playTone(frequency, duration, type = 'square') {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    playEatSound() {
        this.playTone(800, 0.1);
    }

    playGameOverSound() {
        this.playTone(200, 0.5);
    }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    const game = new SnakeGame();
    const soundManager = new SoundManager();
    
    // 添加音效到游戏中
    const originalUpdate = game.update.bind(game);
    game.update = function() {
        const oldScore = this.score;
        originalUpdate();
        
        // 检查是否得分
        if (this.score > oldScore) {
            soundManager.playEatSound();
        }
    };
    
    const originalGameOver = game.gameOver.bind(game);
    game.gameOver = function() {
        soundManager.playGameOverSound();
        originalGameOver();
    };
    
    console.log('像素风贪吃蛇游戏已加载完成！');
});