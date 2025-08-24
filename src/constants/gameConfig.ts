export const GAME_CONFIG = {
  PADDLE: {
    WIDTH: 150,
    HEIGHT: 23,
    SPEED: 10,
  },
  BALL: {
    RADIUS: 10,
    SPEED_X: 5,
    SPEED_Y: -5,
  },
} as const;

export default GAME_CONFIG;
