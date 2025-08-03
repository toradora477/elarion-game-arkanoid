import { Application, Container } from 'pixi.js';
import { Paddle } from './components/Paddle';
import { Ball } from './components/Ball';
import { Blocks } from './components/Blocks';

export function initGame(app: Application) {
  const stage = app.stage;
  const gameContainer = new Container();
  stage.addChild(gameContainer);

  const paddle = new Paddle();
  const ball = new Ball();
  const blocks = new Blocks();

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
