const Physics = {
    update(entity) {
        entity.x += entity.vx;
        this.handleHorizontalCollision(entity);

        entity.y += entity.vy;
        this.handleVerticalCollision(entity);

        if (entity.y > CANVAS_HEIGHT + 100) {
            if (entity === Player) {
                entity.die();
            }
        }
    },

    updateEnemy(enemy) {
        enemy.x += enemy.vx;
        this.handleHorizontalCollision(enemy);

        enemy.y += enemy.vy;
        this.handleVerticalCollisionEnemy(enemy);
    },

    handleHorizontalCollision(entity) {
        const corners = [
            { x: entity.x, y: entity.y },
            { x: entity.x + entity.width, y: entity.y },
            { x: entity.x, y: entity.y + entity.height - 1 },
            { x: entity.x + entity.width, y: entity.y + entity.height - 1 }
        ];

        for (const corner of corners) {
            const tile = Level.getTile(corner.x, corner.y);
            if (Level.isSolid(tile)) {
                if (entity.vx > 0) {
                    entity.x = Math.floor(corner.x / TILE_SIZE) * TILE_SIZE - entity.width;
                    if (entity.vx !== 0 && entity !== Player) {
                        entity.vx = -entity.vx;
                    }
                } else if (entity.vx < 0) {
                    entity.x = (Math.floor(corner.x / TILE_SIZE) + 1) * TILE_SIZE;
                    if (entity.vx !== 0 && entity !== Player) {
                        entity.vx = -entity.vx;
                    }
                }
                entity.vx = 0;
                break;
            }
        }
    },

    handleVerticalCollision(entity) {
        entity.onGround = false;

        if (entity.vy > 0) {
            const corners = [
                { x: entity.x + 2, y: entity.y + entity.height },
                { x: entity.x + entity.width - 2, y: entity.y + entity.height }
            ];

            for (const corner of corners) {
                const tile = Level.getTile(corner.x, corner.y);
                if (Level.isSolid(tile)) {
                    entity.y = Math.floor(corner.y / TILE_SIZE) * TILE_SIZE - entity.height;
                    entity.vy = 0;
                    entity.onGround = true;
                    entity.isJumping = false;
                    break;
                }
            }
        } else if (entity.vy < 0) {
            const corners = [
                { x: entity.x + 2, y: entity.y },
                { x: entity.x + entity.width - 2, y: entity.y }
            ];

            for (const corner of corners) {
                const tile = Level.getTile(corner.x, corner.y);
                if (Level.isSolid(tile)) {
                    entity.y = (Math.floor(corner.y / TILE_SIZE) + 1) * TILE_SIZE;
                    entity.vy = 0;

                    if (entity === Player) {
                        const hitResult = Level.hitBlock(corner.x, corner.y);
                        if (hitResult) {
                            if (hitResult.type === 'question' && hitResult.hasItem) {
                                entity.grow();
                                Game.addScore(1000);
                            } else if (hitResult.type === 'brick') {
                                Game.addScore(50);
                                Game.addParticles(corner.x, corner.y, COLORS.brick);
                            }
                        }
                    }
                    break;
                }
            }
        }
    },

    handleVerticalCollisionEnemy(enemy) {
        enemy.onGround = false;

        if (enemy.vy > 0) {
            const corners = [
                { x: enemy.x + 2, y: enemy.y + enemy.height },
                { x: enemy.x + enemy.width - 2, y: enemy.y + enemy.height }
            ];

            for (const corner of corners) {
                const tile = Level.getTile(corner.x, corner.y);
                if (Level.isSolid(tile)) {
                    enemy.y = Math.floor(corner.y / TILE_SIZE) * TILE_SIZE - enemy.height;
                    enemy.vy = 0;
                    enemy.onGround = true;
                    break;
                }
            }
        }
    },

    checkCollision(a, b) {
        return a.x < b.x + b.width &&
               a.x + a.width > b.x &&
               a.y < b.y + b.height &&
               a.y + a.height > b.y;
    }
};
