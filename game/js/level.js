const Level = {
    tiles: [],
    coins: [],
    enemies: [],
    decorations: [],
    width: 0,
    height: 15,
    flagX: 0,
    castleX: 0,

    generate() {
        this.tiles = [];
        this.coins = [];
        this.enemies = [];
        this.decorations = [];

        const levelLength = 220;
        this.width = levelLength * TILE_SIZE;
        const groundY = 12;

        for (let x = 0; x < levelLength; x++) {
            this.tiles[x] = [];
            for (let y = 0; y < this.height; y++) {
                this.tiles[x][y] = TILE_TYPES.EMPTY;
            }
        }

        for (let x = 0; x < levelLength; x++) {
            for (let y = groundY; y < this.height; y++) {
                this.tiles[x][y] = TILE_TYPES.GROUND;
            }
        }

        const gaps = [
            { start: 28, end: 30 },
            { start: 58, end: 60 },
            { start: 88, end: 91 },
            { start: 128, end: 130 },
            { start: 168, end: 170 }
        ];

        gaps.forEach(gap => {
            for (let x = gap.start; x <= gap.end; x++) {
                for (let y = groundY; y < this.height; y++) {
                    this.tiles[x][y] = TILE_TYPES.EMPTY;
                }
            }
        });

        this.addBlock(16, 8, TILE_TYPES.BRICK);
        this.addBlock(20, 8, TILE_TYPES.QUESTION);
        this.addBlock(21, 8, TILE_TYPES.BRICK);
        this.addBlock(22, 8, TILE_TYPES.QUESTION);
        this.addBlock(23, 8, TILE_TYPES.BRICK);
        this.addBlock(24, 8, TILE_TYPES.QUESTION);
        this.addBlock(22, 4, TILE_TYPES.QUESTION);

        for (let x = 32; x < 38; x++) {
            this.tiles[x][8] = TILE_TYPES.BRICK;
            this.tiles[x][9] = TILE_TYPES.BRICK;
        }

        this.addPipe(42, groundY, 2);
        this.addPipe(52, groundY, 3);
        this.addPipe(78, groundY, 4);
        this.addPipe(95, groundY, 4);

        for (let x = 104; x < 110; x++) {
            this.tiles[x][7] = TILE_TYPES.BRICK;
            this.tiles[x][8] = TILE_TYPES.BRICK;
        }
        this.tiles[106][5] = TILE_TYPES.QUESTION;
        this.tiles[107][5] = TILE_TYPES.BRICK;

        for (let x = 132; x < 138; x++) {
            this.tiles[x][6] = TILE_TYPES.BRICK;
        }
        for (let x = 140; x < 146; x++) {
            this.tiles[x][5] = TILE_TYPES.BRICK;
        }

        this.addStairs(150, groundY, 1);
        this.addStairs(151, groundY, 2);
        this.addStairs(152, groundY, 3);
        this.addStairs(153, groundY, 4);

        this.addStairs(158, groundY, 4);
        this.addStairs(159, groundY, 3);
        this.addStairs(160, groundY, 2);
        this.addStairs(161, groundY, 1);

        this.addStairs(178, groundY, 1);
        this.addStairs(179, groundY, 2);
        this.addStairs(180, groundY, 3);
        this.addStairs(181, groundY, 4);
        this.addStairs(182, groundY, 5);

        for (let x = 188; x < 198; x++) {
            for (let y = groundY; y < this.height; y++) {
                this.tiles[x][y] = TILE_TYPES.GROUND;
            }
        }

        for (let y = 8; y < groundY; y++) {
            for (let x = 198; x < 200; x++) {
                this.tiles[x][y] = TILE_TYPES.GROUND;
            }
        }

        this.flagX = 202;
        this.castleX = 208;
        for (let y = 5; y < groundY; y++) {
            this.tiles[202][y] = TILE_TYPES.FLAGPOLE;
        }

        for (let x = 208; x < 213; x++) {
            for (let y = groundY - 3; y < groundY; y++) {
                this.tiles[x][y] = TILE_TYPES.CASTLE;
            }
        }

        this.addCoin(22, 7);
        this.addCoin(54, 6);
        this.addCoin(76, 5);
        this.addCoin(78, 5);
        this.addCoin(80, 5);
        this.addCoin(106, 3);
        this.addCoin(135, 4);
        this.addCoin(136, 4);
        this.addCoin(137, 4);
        this.addCoin(142, 3);
        this.addCoin(143, 3);
        this.addCoin(144, 3);
        this.addCoin(185, 6);
        this.addCoin(186, 6);

        this.addGoomba(25, groundY - 1);
        this.addGoomba(45, groundY - 1);
        this.addGoomba(55, groundY - 1);
        this.addGoomba(56, groundY - 1);
        this.addGoomba(82, groundY - 1);
        this.addGoomba(83, groundY - 1);
        this.addGoomba(100, groundY - 1);
        this.addGoomba(120, groundY - 1);
        this.addGoomba(135, groundY - 1);
        this.addGoomba(136, groundY - 1);
        this.addGoomba(165, groundY - 1);

        this.decorations.push({ type: 'cloud', x: 5 * TILE_SIZE, y: 2 * TILE_SIZE, size: 96 });
        this.decorations.push({ type: 'cloud', x: 25 * TILE_SIZE, y: 1.5 * TILE_SIZE, size: 80 });
        this.decorations.push({ type: 'cloud', x: 50 * TILE_SIZE, y: 3 * TILE_SIZE, size: 96 });
        this.decorations.push({ type: 'cloud', x: 80 * TILE_SIZE, y: 2 * TILE_SIZE, size: 88 });
        this.decorations.push({ type: 'cloud', x: 110 * TILE_SIZE, y: 1.5 * TILE_SIZE, size: 96 });
        this.decorations.push({ type: 'cloud', x: 140 * TILE_SIZE, y: 2.5 * TILE_SIZE, size: 80 });
        this.decorations.push({ type: 'cloud', x: 170 * TILE_SIZE, y: 2 * TILE_SIZE, size: 96 });
        this.decorations.push({ type: 'cloud', x: 195 * TILE_SIZE, y: 1.5 * TILE_SIZE, size: 88 });

        this.decorations.push({ type: 'bush', x: 10 * TILE_SIZE, y: groundY * TILE_SIZE, size: 96 });
        this.decorations.push({ type: 'bush', x: 48 * TILE_SIZE, y: groundY * TILE_SIZE, size: 80 });
        this.decorations.push({ type: 'bush', x: 90 * TILE_SIZE, y: groundY * TILE_SIZE, size: 96 });
        this.decorations.push({ type: 'bush', x: 122 * TILE_SIZE, y: groundY * TILE_SIZE, size: 88 });
        this.decorations.push({ type: 'bush', x: 175 * TILE_SIZE, y: groundY * TILE_SIZE, size: 80 });

        this.decorations.push({ type: 'hill', x: 0, y: groundY * TILE_SIZE, size: 160 });
        this.decorations.push({ type: 'hill', x: 70 * TILE_SIZE, y: groundY * TILE_SIZE, size: 128 });
        this.decorations.push({ type: 'hill', x: 130 * TILE_SIZE, y: groundY * TILE_SIZE, size: 144 });
        this.decorations.push({ type: 'hill', x: 190 * TILE_SIZE, y: groundY * TILE_SIZE, size: 96 });
    },

    addBlock(x, y, type) {
        if (x >= 0 && x < this.tiles.length && y >= 0 && y < this.height) {
            this.tiles[x][y] = type;
        }
    },

    addPipe(x, groundY, height) {
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < height; j++) {
                const isTop = j === 0;
                if (i === 0) {
                    this.tiles[x + i][groundY - height + j] = isTop ? TILE_TYPES.PIPE_TOP_LEFT : TILE_TYPES.PIPE_BODY_LEFT;
                } else {
                    this.tiles[x + i][groundY - height + j] = isTop ? TILE_TYPES.PIPE_TOP_RIGHT : TILE_TYPES.PIPE_BODY_RIGHT;
                }
            }
        }
    },

    addStairs(x, groundY, height) {
        for (let h = 0; h < height; h++) {
            for (let w = 0; w <= h; w++) {
                this.tiles[x + w][groundY - 1 - h] = TILE_TYPES.STAIR;
            }
        }
    },

    addCoin(x, y) {
        this.coins.push({
            x: x * TILE_SIZE + 4,
            y: y * TILE_SIZE + 4,
            collected: false,
            frame: Math.floor(Math.random() * COIN_SPIN_FRAMES * 8)
        });
    },

    addGoomba(x, y) {
        this.enemies.push({
            x: x * TILE_SIZE,
            y: y * TILE_SIZE,
            vx: -ENEMY_SPEED,
            vy: 0,
            width: GOOMBA_WIDTH,
            height: GOOMBA_HEIGHT,
            alive: true,
            squashed: false,
            squashTimer: 0,
            onGround: false,
            frame: 0
        });
    },

    getTile(x, y) {
        const tx = Math.floor(x / TILE_SIZE);
        const ty = Math.floor(y / TILE_SIZE);
        if (tx < 0 || tx >= this.tiles.length || ty < 0 || ty >= this.height) {
            return TILE_TYPES.EMPTY;
        }
        return this.tiles[tx][ty];
    },

    isSolid(type) {
        return type === TILE_TYPES.GROUND || type === TILE_TYPES.BRICK ||
               type === TILE_TYPES.QUESTION || type === TILE_TYPES.USED_QUESTION ||
               type === TILE_TYPES.PIPE_TOP_LEFT || type === TILE_TYPES.PIPE_TOP_RIGHT ||
               type === TILE_TYPES.PIPE_BODY_LEFT || type === TILE_TYPES.PIPE_BODY_RIGHT ||
               type === TILE_TYPES.STAIR || type === TILE_TYPES.CASTLE ||
               type === TILE_TYPES.BREAKABLE;
    },

    hitBlock(x, y) {
        const tx = Math.floor(x / TILE_SIZE);
        const ty = Math.floor(y / TILE_SIZE);
        if (tx >= 0 && tx < this.tiles.length && ty >= 0 && ty < this.height) {
            const type = this.tiles[tx][ty];
            if (type === TILE_TYPES.QUESTION) {
                this.tiles[tx][ty] = TILE_TYPES.USED_QUESTION;
                return { type: 'question', hasItem: true };
            }
            if (type === TILE_TYPES.BRICK) {
                this.tiles[tx][ty] = TILE_TYPES.BREAKABLE;
                return { type: 'brick', broken: true };
            }
        }
        return null;
    },

    draw(ctx, cameraX) {
        ctx.fillStyle = COLORS.sky;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        this.decorations.forEach(dec => {
            const sx = dec.x - cameraX;
            if (sx > -200 && sx < CANVAS_WIDTH + 200) {
                if (dec.type === 'cloud') Sprites.drawCloud(ctx, sx, dec.y, dec.size);
                else if (dec.type === 'bush') Sprites.drawBush(ctx, sx, dec.y, dec.size);
                else if (dec.type === 'hill') Sprites.drawHill(ctx, sx, dec.y, dec.size);
            }
        });

        const startX = Math.max(0, Math.floor(cameraX / TILE_SIZE) - 1);
        const endX = Math.min(this.tiles.length, Math.ceil((cameraX + CANVAS_WIDTH) / TILE_SIZE) + 1);

        for (let x = startX; x < endX; x++) {
            for (let y = 0; y < this.height; y++) {
                const tile = this.tiles[x][y];
                const sx = x * TILE_SIZE - cameraX;
                const sy = y * TILE_SIZE;

                if (tile === TILE_TYPES.GROUND) {
                    Sprites.drawGround(ctx, sx, sy);
                } else if (tile === TILE_TYPES.BRICK) {
                    Sprites.drawBrick(ctx, sx, sy, false);
                } else if (tile === TILE_TYPES.QUESTION) {
                    Sprites.drawQuestionBlock(ctx, sx, sy, false, 0);
                } else if (tile === TILE_TYPES.USED_QUESTION) {
                    Sprites.drawQuestionBlock(ctx, sx, sy, true, 0);
                } else if (tile === TILE_TYPES.BREAKABLE) {
                    Sprites.drawBrick(ctx, sx, sy, true);
                } else if (tile === TILE_TYPES.PIPE_TOP_LEFT || tile === TILE_TYPES.PIPE_TOP_RIGHT) {
                    if (tile === TILE_TYPES.PIPE_TOP_LEFT) {
                        let pipeH = TILE_SIZE;
                        for (let py = y + 1; py < this.height; py++) {
                            if (this.tiles[x][py] === TILE_TYPES.PIPE_BODY_LEFT) pipeH += TILE_SIZE;
                            else break;
                        }
                        Sprites.drawPipe(ctx, sx, sy, true, pipeH);
                    }
                } else if (tile === TILE_TYPES.STAIR) {
                    ctx.fillStyle = COLORS.ground;
                    ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = COLORS.groundTop;
                    ctx.fillRect(sx, sy, TILE_SIZE, 4);
                } else if (tile === TILE_TYPES.CASTLE) {
                    if (x === this.castleX) {
                        Sprites.drawCastle(ctx, sx, sy);
                    }
                } else if (tile === TILE_TYPES.FLAGPOLE) {
                    if (x === this.flagX) {
                        let poleH = 0;
                        for (let py = y; py < this.height; py++) {
                            if (this.tiles[x][py] === TILE_TYPES.FLAGPOLE) poleH += TILE_SIZE;
                            else break;
                        }
                        Sprites.drawFlagpole(ctx, sx, sy, poleH);
                    }
                }
            }
        }
    }
};
