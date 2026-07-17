const TILE_SIZE = 32;
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 480;
const GRAVITY = 0.6;
const FRICTION = 0.85;
const MAX_FALL_SPEED = 14;

const PLAYER_SPEED = 4;
const PLAYER_RUN_SPEED = 6;
const PLAYER_JUMP_FORCE = -12.5;
const PLAYER_BOUNCE_FORCE = -8;
const PLAYER_WIDTH = 28;
const PLAYER_HEIGHT = 32;
const PLAYER_SUPER_HEIGHT = 48;

const ENEMY_SPEED = 1.2;
const GOOMBA_WIDTH = 28;
const GOOMBA_HEIGHT = 28;

const COIN_SIZE = 24;
const COIN_SPIN_FRAMES = 4;

const COLORS = {
    sky: '#5c94fc',
    ground: '#c84c0c',
    groundTop: '#00a800',
    brick: '#c84c0c',
    brickLine: '#000',
    question: '#fcbc3c',
    questionMark: '#fff',
    pipe: '#00a800',
    pipeDark: '#005800',
    pipeLight: '#00c800',
    mario: '#e52521',
    marioSkin: '#fca044',
    marioHair: '#6b3410',
    marioBlue: '#0000a8',
    goomba: '#8b4513',
    goombaDark: '#5c2e0a',
    coin: '#fcbc3c',
    coinDark: '#c89400',
    flagpole: '#888',
    flag: '#00c800',
    castle: '#a8a8a8',
    cloud: '#fff',
    bush: '#00a800',
    hill: '#00a800'
};

const TILE_TYPES = {
    EMPTY: 0,
    GROUND: 1,
    BRICK: 2,
    QUESTION: 3,
    USED_QUESTION: 4,
    PIPE_TOP_LEFT: 5,
    PIPE_TOP_RIGHT: 6,
    PIPE_BODY_LEFT: 7,
    PIPE_BODY_RIGHT: 8,
    FLAGPOLE: 9,
    CASTLE: 10,
    STAIR: 11,
    BREAKABLE: 12
};
