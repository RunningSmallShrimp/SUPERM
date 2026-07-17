const Game = {
    canvas: null,
    ctx: null,
    state: 'start',
    score: 0,
    coins: 0,
    lives: 3,
    time: 400,
    timer: 0,
    cameraX: 0,
    particles: [],
    frameCount: 0,

    init() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        Input.init();
        this.reset();
        this.gameLoop();
    },

    reset() {
        this.score = 0;
        this.coins = 0;
        this.lives = 3;
        this.time = 400;
        this.cameraX = 0;
        this.particles = [];
        this.frameCount = 0;
        Level.generate();
        Player.reset();
        this.updateHUD();
    },

    resetPlayer() {
        Player.reset();
        this.cameraX = 0;
        this.time = 400;
        this.particles = [];
    },

    gameLoop() {
        this.frameCount++;
        this.update();
        this.render();
        Input.clearFrame();
        requestAnimationFrame(() => this.gameLoop());
    },

    update() {
        if (this.state === 'start') {
            if (Input.isStartPressed()) {
                this.state = 'playing';
                document.getElementById('start-screen').classList.add('hidden');
            }
            return;
        }

        if (this.state === 'gameover') {
            if (Input.isStartPressed()) {
                this.reset();
                this.state = 'playing';
                document.getElementById('gameover-screen').classList.add('hidden');
            }
            return;
        }

        if (this.state === 'win') {
            if (Input.isStartPressed()) {
                this.reset();
                this.state = 'playing';
                document.getElementById('win-screen').classList.add('hidden');
            }
            return;
        }

        if (this.state !== 'playing') return;

        this.timer++;
        if (this.timer >= 60) {
            this.timer = 0;
            this.time--;
            if (this.time <= 0) {
                Player.die();
            }
            this.updateHUD();
        }

        Player.update();

        Level.coins.forEach(coin => {
            if (!coin.collected) {
                Coin.update(coin);
                if (Physics.checkCollision(Player, {
                    x: coin.x, y: coin.y,
                    width: COIN_SIZE, height: COIN_SIZE
                })) {
                    Coin.collect(coin);
                    this.coins++;
                    this.addScore(200);
                    if (this.coins >= 100) {
                        this.coins = 0;
                        this.lives++;
                    }
                    this.updateHUD();
                }
            }
        });

        Coin.updateAnimations();

        Level.enemies.forEach(enemy => {
            if (enemy.alive) {
                Enemy.update(enemy);

                if (!enemy.squashed && Physics.checkCollision(Player, enemy)) {
                    if (Player.vy > 0 && Player.y + Player.height < enemy.y + enemy.height / 2) {
                        Enemy.squash(enemy);
                        Player.bounce();
                        this.addScore(100);
                    } else if (!Player.invincible) {
                        Player.takeDamage();
                    }
                }
            }
        });

        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += GRAVITY * 0.5;
            p.life--;
            return p.life > 0;
        });

        if (Player.dead && Player.deadTimer > 90) {
            this.lives--;
            if (this.lives <= 0) {
                this.state = 'gameover';
                document.getElementById('gameover-screen').classList.remove('hidden');
            } else {
                this.resetPlayer();
                Level.enemies.forEach(e => {
                    if (e.squashed) e.alive = false;
                });
            }
            this.updateHUD();
        }

        if (Player.winning && Player.winTimer > 180) {
            this.state = 'win';
            document.getElementById('final-score').textContent = 'Score: ' + this.score;
            document.getElementById('win-screen').classList.remove('hidden');
        }

        const flagTileX = Level.flagX * TILE_SIZE;
        if (!Player.winning && !Player.dead && Player.x + Player.width > flagTileX && Player.x < flagTileX + TILE_SIZE * 6) {
            if (Player.y < 12 * TILE_SIZE) {
                Player.win();
                this.addScore(2000);
                this.addScore(this.time * 50);
                this.updateHUD();
            }
        }

        if (Player.x < this.cameraX + 16) {
            Player.x = this.cameraX + 16;
            if (Player.vx < 0) Player.vx = 0;
        }

        const targetCamX = Player.x - CANVAS_WIDTH / 3;
        if (targetCamX > this.cameraX) {
            this.cameraX = targetCamX;
        }
        if (this.cameraX < 0) this.cameraX = 0;
        const maxCamX = Level.width - CANVAS_WIDTH;
        if (this.cameraX > maxCamX) this.cameraX = maxCamX;
    },

    render() {
        this.ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        Level.draw(this.ctx, this.cameraX);

        Level.coins.forEach(coin => Coin.draw(this.ctx, coin, this.cameraX));
        Coin.drawAnimations(this.ctx, this.cameraX);

        Level.enemies.forEach(enemy => Enemy.draw(this.ctx, enemy, this.cameraX));

        this.particles.forEach(p => {
            const sx = p.x - this.cameraX;
            Sprites.drawParticle(this.ctx, sx, p.y, p.vx, p.vy, p.color, p.life, p.size);
        });

        if (this.state !== 'start') {
            Player.draw(this.ctx, this.cameraX);
        }
    },

    addScore(points) {
        this.score += points;
        this.updateHUD();
    },

    addParticles(x, y, color) {
        for (let i = 0; i < 8; i++) {
            this.particles.push({
                x: x + Math.random() * TILE_SIZE,
                y: y,
                vx: (Math.random() - 0.5) * 6,
                vy: -Math.random() * 8 - 2,
                color: color,
                life: 30 + Math.random() * 20,
                size: 4 + Math.random() * 4
            });
        }
    },

    updateHUD() {
        document.getElementById('score').textContent = String(this.score).padStart(6, '0');
        document.getElementById('coins').textContent = String(this.coins).padStart(2, '0');
        document.getElementById('time').textContent = String(Math.max(0, this.time)).padStart(3, '0');
        document.getElementById('lives').textContent = String(this.lives);
        document.getElementById('world').textContent = '1-1';
    }
};

window.addEventListener('load', () => Game.init());
