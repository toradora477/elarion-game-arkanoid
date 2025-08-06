import { Application, Container } from 'pixi.js';
import { Blocks, Ball, Paddle } from './components';

export function initGame(app: Application) {
  const stage = app.stage;
  const gameContainer = new Container();
  stage.addChild(gameContainer);

  const paddle = new Paddle(app.screen);
  const ball = new Ball();
  const blocks = new Blocks(app.screen);

  gameContainer.addChild(paddle, ball, ...blocks.blocks);

  const keys: Record<string, boolean> = {};
  window.addEventListener('keydown', (e) => (keys[e.code] = true));
  window.addEventListener('keyup', (e) => (keys[e.code] = false));

  app.ticker.add(() => {
    paddle.update(keys, app.screen);
    ball.update(paddle, app.screen);
    blocks.checkCollision(ball, gameContainer);
  });
}
