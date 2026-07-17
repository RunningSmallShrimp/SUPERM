const Player = {
    x: 64,
    y: 0,
    vx: 0,
    vy: 0,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    facingRight: true,
    onGround: false,
    isJumping: false,
    isRunning: false,
    isSuper: false,
    invincible: false,
    invincibleTimer: 0,
    frame: 0,
    frameTimer: 0,
    dead: false,
    deadTimer: 0,
    winning: false,
    winTimer: 0,

    reset() {
        this.x = 64;
        this.y = (12 - 1) * TILE_SIZE - PLAYER_HEIGHT;
        this.vx = 0;
        this.vy = 0;
        this.facingRight = true;
        this.onGround = false;
        this.isJumping = false;
        this.isRunning = false;
        this.isSuper = false;
        this.invincible = false;
        this.invincibleTimer = 0;
        this.frame = 0;
        this.frameTimer = 0;
        this.dead = false;
        this.deadTimer = 0;
        this.winning = false;
        this.winTimer = 0;
        this.height = PLAYER_HEIGHT;
    },

    update(dt) {
        if (this.dead) {
            this.deadTimer++;
            this.vy += GRAVITY;
            this.y += this.vy;
            return;
        }

        if (this.winning) {
            this.winTimer++;
            if (this.winTimer < 30) {
                this.y += 2;
            } else if (this.winTimer < 60) {
                this.y -= 3;
            } else {
                this.x += 3;
                this.vy += GRAVITY;
                this.y += this.vy;
                const groundY = (12 - 1) * TILE_SIZE - this.height;
                if (this.y >= groundY) {
                    this.y = groundY;
                    this.vy = 0;
                }
            }
            if (this.onGround && this.winTimer > 90) {
                this.frameTimer++;
                if (this.frameTimer > 8) {
                    this.frame++;
                    this.frameTimer = 0;
                }
            }
            return;
        }

        if (this.invincible) {
            this.invincibleTimer--;
            if (this.invincibleTimer <= 0) {
                this.invincible = false;
            }
        }

        const speed = Input.isRun() ? PLAYER_RUN_SPEED : PLAYER_SPEED;

        if (Input.isLeft()) {
            this.vx -= 0.5;
            if (this.vx < -speed) this.vx = -speed;
            this.facingRight = false;
        } else if (Input.isRight()) {
            this.vx += 0.5;
            if (this.vx > speed) this.vx = speed;
            this.facingRight = true;
        } else {
            this.vx *= FRICTION;
            if (Math.abs(this.vx) < 0.1) this.vx = 0;
        }

        this.isRunning = Math.abs(this.vx) > 0.5 && this.onGround;

        if (Input.isJumpPressed() && this.onGround) {
            this.vy = PLAYER_JUMP_FORCE;
            this.onGround = false;
            this.isJumping = true;
        }

        if (!Input.isJump() && this.vy < 0) {
            this.vy *= 0.8;
        }

        this.vy += GRAVITY;
        if (this.vy > MAX_FALL_SPEED) this.vy = MAX_FALL_SPEED;

        if (this.isRunning) {
            this.frameTimer++;
            if (this.frameTimer > 6) {
                this.frame++;
                this.frameTimer = 0;
            }
        } else {
            this.frame = 0;
        }

        Physics.update(this);
    },

    bounce() {
        this.vy = PLAYER_BOUNCE_FORCE;
        this.onGround = false;
    },

    takeDamage() {
        if (this.invincible || this.dead) return;

        if (this.isSuper) {
            this.isSuper = false;
            this.height = PLAYER_HEIGHT;
            this.y += PLAYER_SUPER_HEIGHT - PLAYER_HEIGHT;
            this.invincible = true;
            this.invincibleTimer = 120;
        } else {
            this.die();
        }
    },

    die() {
        this.dead = true;
        this.deadTimer = 0;
        this.vy = -10;
        this.vx = 0;
    },

    grow() {
        this.isSuper = true;
        this.height = PLAYER_SUPER_HEIGHT;
        this.y -= PLAYER_SUPER_HEIGHT - PLAYER_HEIGHT;
    },

    win() {
        this.winning = true;
        this.winTimer = 0;
        this.vx = 0;
        this.vy = 0;
    },

    draw(ctx, cameraX) {
        if (this.invincible && Math.floor(this.invincibleTimer / 4) % 2 === 0) {
            return;
        }

        const sx = this.x - cameraX;
        Sprites.drawMario(
            ctx, sx, this.y, this.facingRight,
            !this.onGround, this.isRunning, this.frame, this.isSuper
        );
    }
};
