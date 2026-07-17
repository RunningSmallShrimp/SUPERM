const Coin = {
    collected: [],
    animating: [],

    update(coin) {
        if (coin.collected) return;
        coin.frame++;
    },

    collect(coin) {
        coin.collected = true;
        this.animating.push({
            x: coin.x,
            y: coin.y,
            vy: -6,
            life: 30
        });
    },

    updateAnimations() {
        this.animating = this.animating.filter(anim => {
            anim.y += anim.vy;
            anim.vy += GRAVITY * 0.5;
            anim.life--;
            return anim.life > 0;
        });
    },

    draw(ctx, coin, cameraX) {
        if (coin.collected) return;
        const sx = coin.x - cameraX;
        Sprites.drawCoin(ctx, sx, coin.y, coin.frame);
    },

    drawAnimations(ctx, cameraX) {
        this.animating.forEach(anim => {
            const sx = anim.x - cameraX;
            ctx.globalAlpha = anim.life / 30;
            ctx.fillStyle = COLORS.coin;
            ctx.beginPath();
            ctx.arc(sx + COIN_SIZE / 2, anim.y + COIN_SIZE / 2, COIN_SIZE / 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        });
    }
};
