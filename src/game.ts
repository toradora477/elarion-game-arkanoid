import { Application, Container } from 'pixi.js';
import { Blocks, Ball, Paddle } from './components';

import { StatsPanel } from './components/StatsPanel';

export function initGame(app: Application) {
  const stage = app.stage;
  const gameContainer = new Container();
  stage.addChild(gameContainer);

  const paddle = new Paddle(app.screen);
  const ball = new Ball();
  const blocks = new Blocks(app.screen);

  gameContainer.addChild(paddle, ball, ...blocks.blocks);

  const statsPanel = new StatsPanel(app.screen, 'right');
  stage.addChild(statsPanel);

  const keys: Record<string, boolean> = {};
  window.addEventListener('keydown', (e) => (keys[e.code] = true));
  window.addEventListener('keyup', (e) => (keys[e.code] = false));

  let score = 0;
  let lives = 3;

  app.ticker.add(() => {
    paddle.update(keys, app.screen);
    ball.update(paddle, app.screen);
    const destroyed = blocks.checkCollision(ball, gameContainer);
    score += destroyed;
    statsPanel.updateStats(score, lives);
  });
}
