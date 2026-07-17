const Enemy = {
    update(enemy) {
        if (!enemy.alive) return;

        if (enemy.squashed) {
            enemy.squashTimer++;
            if (enemy.squashTimer > 30) {
                enemy.alive = false;
            }
            return;
        }

        enemy.frame++;
        enemy.vy += GRAVITY;
        if (enemy.vy > MAX_FALL_SPEED) enemy.vy = MAX_FALL_SPEED;

        enemy.onGround = false;

        Physics.updateEnemy(enemy);

        if (enemy.vx === 0) {
            enemy.vx = -ENEMY_SPEED;
        }
    },

    squash(enemy) {
        enemy.squashed = true;
        enemy.squashTimer = 0;
        enemy.vx = 0;
        enemy.vy = 0;
    },

    draw(ctx, enemy, cameraX) {
        if (!enemy.alive) return;
        const sx = enemy.x - cameraX;
        Sprites.drawGoomba(ctx, sx, enemy.y, enemy.squashed, enemy.frame);
    }
};
