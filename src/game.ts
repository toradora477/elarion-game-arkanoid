import { Application, Container } from 'pixi.js';
// import { createPaddle, movePaddle } from './components/Paddle';
import { Paddle } from './components/Paddle';
import { createBall, moveBall } from './components/Ball';
import { createBlocks, checkBlockCollision } from './components/Blocks';

export function initGame(app: Application) {
  const stage = app.stage;
  const gameContainer = new Container();
  stage.addChild(gameContainer);

  const paddle = new Paddle();

  // const paddle = createPaddle();
  const ball = createBall();
  const blocks = createBlocks();

  gameContainer.addChild(paddle, ball, ...blocks);

  const keys: Record<string, boolean> = {};
  window.addEventListener('keydown', (e) => (keys[e.code] = true));
  window.addEventListener('keyup', (e) => (keys[e.code] = false));

  app.ticker.add(() => {
    paddle.update(keys, app.screen);
    // movePaddle(paddle, keys, app.screen);
    moveBall(ball, paddle, blocks, app.screen);
    checkBlockCollision(ball, blocks, gameContainer);
  });
}
