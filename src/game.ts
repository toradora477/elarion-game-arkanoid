import { Application, Container } from 'pixi.js';
import { createPaddle, movePaddle } from './paddle';
import { createBall, moveBall } from './ball';
import { createBlocks, checkBlockCollision } from './blocks';

export function initGame(app: Application) {
  const stage = app.stage;
  const gameContainer = new Container();
  stage.addChild(gameContainer);

  const paddle = createPaddle();
  const ball = createBall();
  const blocks = createBlocks();

  gameContainer.addChild(paddle, ball, ...blocks);

  const keys: Record<string, boolean> = {};
  window.addEventListener('keydown', (e) => (keys[e.code] = true));
  window.addEventListener('keyup', (e) => (keys[e.code] = false));

  app.ticker.add(() => {
    movePaddle(paddle, keys, app.screen);
    moveBall(ball, paddle, blocks, app.screen);
    checkBlockCollision(ball, blocks, gameContainer);
  });
}
