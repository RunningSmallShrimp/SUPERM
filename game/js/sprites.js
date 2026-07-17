const Sprites = {
    drawMario(ctx, x, y, facingRight, isJumping, isRunning, frame, isSuper) {
        const h = isSuper ? PLAYER_SUPER_HEIGHT : PLAYER_HEIGHT;
        const w = PLAYER_WIDTH;
        ctx.save();
        if (!facingRight) {
            ctx.translate(x + w, y);
            ctx.scale(-1, 1);
            x = 0;
            y = 0;
        }

        ctx.fillStyle = COLORS.marioBlue;
        ctx.fillRect(x + 4, y + h - 12, 20, 12);
        ctx.fillStyle = COLORS.mario;
        ctx.fillRect(x + 2, y + h - 24, 24, 12);
        ctx.fillStyle = COLORS.marioSkin;
        ctx.fillRect(x + 6, y + h - 32, 16, 12);
        ctx.fillStyle = COLORS.marioHair;
        ctx.fillRect(x + 4, y + h - 32, 8, 4);
        ctx.fillRect(x + 18, y + h - 32, 6, 4);
        ctx.fillRect(x + 4, y + h - 28, 2, 6);
        ctx.fillStyle = COLORS.mario;
        ctx.fillRect(x + 2, y + h - 32, 24, 6);
        ctx.fillRect(x + 20, y + h - 26, 6, 4);
        ctx.fillStyle = '#000';
        ctx.fillRect(x + 16, y + h - 26, 3, 3);
        ctx.fillStyle = COLORS.marioSkin;
        ctx.fillRect(x + 18, y + h - 24, 4, 2);
        ctx.fillStyle = COLORS.marioBlue;
        const legOffset = isRunning ? (frame % 2 === 0 ? 0 : 4) : 0;
        ctx.fillRect(x + 6, y + h - 10, 6, 10 - legOffset);
        ctx.fillRect(x + 16, y + h - 10, 6, 6 + legOffset);
        ctx.fillStyle = '#6b3410';
        ctx.fillRect(x + 4, y + h - 4, 8, 4);
        ctx.fillRect(x + 16, y + h - 4, 8, 4);

        if (isJumping) {
            ctx.fillStyle = COLORS.marioSkin;
            ctx.fillRect(x - 2, y + h - 22, 6, 4);
            ctx.fillRect(x + 24, y + h - 22, 6, 4);
        } else {
            ctx.fillStyle = COLORS.marioSkin;
            const armOffset = isRunning ? (frame % 2 === 0 ? -2 : 2) : 0;
            ctx.fillRect(x, y + h - 20 + armOffset, 6, 6);
            ctx.fillRect(x + 22, y + h - 20 - armOffset, 6, 6);
        }

        ctx.restore();
    },

    drawGoomba(ctx, x, y, isSquashed, frame) {
        if (isSquashed) {
            ctx.fillStyle = COLORS.goombaDark;
            ctx.fillRect(x, y + GOOMBA_HEIGHT - 8, GOOMBA_WIDTH, 8);
            ctx.fillStyle = '#000';
            ctx.fillRect(x + 6, y + GOOMBA_HEIGHT - 6, 3, 3);
            ctx.fillRect(x + 18, y + GOOMBA_HEIGHT - 6, 3, 3);
            return;
        }

        ctx.fillStyle = COLORS.goomba;
        ctx.fillRect(x + 4, y, 20, 20);
        ctx.fillRect(x, y + 4, 28, 14);
        ctx.fillStyle = COLORS.goombaDark;
        ctx.fillRect(x + 2, y + 16, 24, 8);
        ctx.fillStyle = '#000';
        ctx.fillRect(x + 5, y + 8, 5, 6);
        ctx.fillRect(x + 18, y + 8, 5, 6);
        ctx.fillStyle = '#fff';
        ctx.fillRect(x + 6, y + 9, 3, 4);
        ctx.fillRect(x + 19, y + 9, 3, 4);
        const footOffset = frame % 2 === 0 ? 0 : 2;
        ctx.fillStyle = '#000';
        ctx.fillRect(x + 2, y + 22, 8, 6 - footOffset);
        ctx.fillRect(x + 18, y + 22, 8, 4 + footOffset);
    },

    drawCoin(ctx, x, y, frame) {
        const spinPhase = Math.floor(frame / 8) % COIN_SPIN_FRAMES;
        const widthMod = [1, 0.6, 0.2, 0.6][spinPhase];
        const cw = COIN_SIZE * widthMod;
        const cx = x + COIN_SIZE / 2 - cw / 2;

        ctx.fillStyle = COLORS.coin;
        ctx.beginPath();
        ctx.ellipse(x + COIN_SIZE / 2, y + COIN_SIZE / 2, cw / 2, COIN_SIZE / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        if (widthMod > 0.3) {
            ctx.fillStyle = COLORS.coinDark;
            ctx.fillRect(cx + cw * 0.3, y + 4, cw * 0.4, COIN_SIZE - 8);
        }
    },

    drawQuestionBlock(ctx, x, y, used, frame) {
        if (used) {
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
            ctx.strokeStyle = '#5c2e0a';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2);
            return;
        }

        const bounce = Math.floor(frame / 10) % 2 === 0 && frame < 30 ? 0 : 0;
        ctx.fillStyle = COLORS.question;
        ctx.fillRect(x, y + bounce, TILE_SIZE, TILE_SIZE);
        ctx.strokeStyle = '#c89400';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1 + bounce, TILE_SIZE - 2, TILE_SIZE - 2);
        ctx.fillStyle = COLORS.questionMark;
        ctx.font = 'bold 18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('?', x + TILE_SIZE / 2, y + TILE_SIZE / 2 + 6 + bounce);
    },

    drawBrick(ctx, x, y, broken) {
        if (broken) {
            ctx.fillStyle = COLORS.brick;
            for (let i = 0; i < 4; i++) {
                const bx = x + (i % 2) * 16;
                const by = y + Math.floor(i / 2) * 16;
                ctx.fillRect(bx, by, 14, 14);
            }
            return;
        }
        ctx.fillStyle = COLORS.brick;
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        ctx.strokeStyle = COLORS.brickLine;
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
        ctx.beginPath();
        ctx.moveTo(x, y + TILE_SIZE / 2);
        ctx.lineTo(x + TILE_SIZE, y + TILE_SIZE / 2);
        ctx.moveTo(x + TILE_SIZE / 2, y);
        ctx.lineTo(x + TILE_SIZE / 2, y + TILE_SIZE / 2);
        ctx.moveTo(x + TILE_SIZE / 4, y + TILE_SIZE / 2);
        ctx.lineTo(x + TILE_SIZE / 4, y + TILE_SIZE);
        ctx.moveTo(x + TILE_SIZE * 3 / 4, y + TILE_SIZE / 2);
        ctx.lineTo(x + TILE_SIZE * 3 / 4, y + TILE_SIZE);
        ctx.stroke();
    },

    drawGround(ctx, x, y) {
        ctx.fillStyle = COLORS.groundTop;
        ctx.fillRect(x, y, TILE_SIZE, 6);
        ctx.fillStyle = COLORS.ground;
        ctx.fillRect(x, y + 6, TILE_SIZE, TILE_SIZE - 6);
        ctx.strokeStyle = '#8b2500';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
        ctx.beginPath();
        ctx.moveTo(x + TILE_SIZE / 2, y + 6);
        ctx.lineTo(x + TILE_SIZE / 2, y + TILE_SIZE);
        ctx.stroke();
    },

    drawPipe(ctx, x, y, isTop, height) {
        ctx.fillStyle = COLORS.pipe;
        if (isTop) {
            ctx.fillRect(x - 4, y, TILE_SIZE + 8, TILE_SIZE);
            ctx.fillStyle = COLORS.pipeLight;
            ctx.fillRect(x - 2, y + 2, 8, TILE_SIZE - 4);
            ctx.fillStyle = COLORS.pipeDark;
            ctx.fillRect(x + TILE_SIZE - 2, y + 2, 4, TILE_SIZE - 4);
            ctx.fillStyle = COLORS.pipe;
            ctx.fillRect(x + 2, y + TILE_SIZE, TILE_SIZE - 4, height - TILE_SIZE);
            ctx.fillStyle = COLORS.pipeLight;
            ctx.fillRect(x + 2, y + TILE_SIZE, 4, height - TILE_SIZE);
            ctx.fillStyle = COLORS.pipeDark;
            ctx.fillRect(x + TILE_SIZE - 4, y + TILE_SIZE, 2, height - TILE_SIZE);
        } else {
            ctx.fillRect(x, y, TILE_SIZE, height);
            ctx.fillStyle = COLORS.pipeLight;
            ctx.fillRect(x, y, 4, height);
            ctx.fillStyle = COLORS.pipeDark;
            ctx.fillRect(x + TILE_SIZE - 4, y, 4, height);
        }
    },

    drawCloud(ctx, x, y, size) {
        ctx.fillStyle = COLORS.cloud;
        ctx.beginPath();
        ctx.arc(x + size * 0.3, y, size * 0.3, 0, Math.PI * 2);
        ctx.arc(x + size * 0.6, y - size * 0.1, size * 0.35, 0, Math.PI * 2);
        ctx.arc(x + size, y, size * 0.3, 0, Math.PI * 2);
        ctx.arc(x + size * 0.5, y + size * 0.15, size * 0.4, 0, Math.PI * 2);
        ctx.fill();
    },

    drawBush(ctx, x, y, size) {
        ctx.fillStyle = COLORS.bush;
        ctx.beginPath();
        ctx.arc(x + size * 0.25, y, size * 0.25, Math.PI, 0);
        ctx.arc(x + size * 0.5, y - size * 0.1, size * 0.3, Math.PI, 0);
        ctx.arc(x + size * 0.75, y, size * 0.25, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(x, y, size, size * 0.3);
    },

    drawHill(ctx, x, y, size) {
        ctx.fillStyle = COLORS.hill;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + size / 2, y - size * 0.6);
        ctx.lineTo(x + size, y);
        ctx.fill();
    },

    drawFlagpole(ctx, x, y, height) {
        ctx.fillStyle = COLORS.flagpole;
        ctx.fillRect(x + TILE_SIZE / 2 - 3, y, 6, height);
        ctx.beginPath();
        ctx.arc(x + TILE_SIZE / 2, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.flag;
        ctx.beginPath();
        ctx.moveTo(x + TILE_SIZE / 2 + 3, y + 8);
        ctx.lineTo(x + TILE_SIZE / 2 + 36, y + 20);
        ctx.lineTo(x + TILE_SIZE / 2 + 3, y + 32);
        ctx.fill();
    },

    drawCastle(ctx, x, y) {
        ctx.fillStyle = COLORS.castle;
        ctx.fillRect(x, y + 32, TILE_SIZE * 3, TILE_SIZE * 2);
        ctx.fillRect(x + 8, y, TILE_SIZE * 2.5, TILE_SIZE);
        ctx.fillStyle = '#000';
        ctx.fillRect(x + TILE_SIZE, y + TILE_SIZE * 1.5, TILE_SIZE, TILE_SIZE * 1.5);
        ctx.fillStyle = COLORS.castle;
        ctx.fillRect(x - 8, y, 12, TILE_SIZE * 3);
        ctx.fillRect(x + TILE_SIZE * 3 - 4, y, 12, TILE_SIZE * 3);
        for (let i = 0; i < 3; i++) {
            ctx.fillRect(x - 8 + i * 4, y - 8, 4, 8);
            ctx.fillRect(x + TILE_SIZE * 3 - 4 + i * 4, y - 8, 4, 8);
        }
    },

    drawParticle(ctx, x, y, vx, vy, color, life, size) {
        ctx.fillStyle = color;
        ctx.globalAlpha = life / 30;
        ctx.fillRect(x, y, size, size);
        ctx.globalAlpha = 1;
    }
};
