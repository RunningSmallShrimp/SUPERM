const Input = {
    keys: {},
    keysPressed: {},

    init() {
        window.addEventListener('keydown', (e) => {
            if (!this.keys[e.code]) {
                this.keysPressed[e.code] = true;
            }
            this.keys[e.code] = true;
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    },

    isDown(code) {
        return this.keys[code] === true;
    },

    isPressed(code) {
        if (this.keysPressed[code]) {
            this.keysPressed[code] = false;
            return true;
        }
        return false;
    },

    isLeft() {
        return this.isDown('ArrowLeft') || this.isDown('KeyA');
    },

    isRight() {
        return this.isDown('ArrowRight') || this.isDown('KeyD');
    },

    isJump() {
        return this.isDown('ArrowUp') || this.isDown('KeyW') || this.isDown('Space');
    },

    isJumpPressed() {
        return this.isPressed('ArrowUp') || this.isPressed('KeyW') || this.isPressed('Space');
    },

    isRun() {
        return this.isDown('ShiftLeft') || this.isDown('ShiftRight');
    },

    isStartPressed() {
        return this.isPressed('Enter') || this.isPressed('Space');
    },

    clearFrame() {
        this.keysPressed = {};
    }
};
