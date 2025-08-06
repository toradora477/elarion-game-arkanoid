import { Application, Container, Rectangle } from 'pixi.js';
import { Blocks, Ball, Paddle } from './components';
import { StatsPanel } from './components/StatsPanel';

export function initGame(app: Application) {
  const stage = app.stage;

  const gameWidth = app.screen.width * 0.85;
  const statsWidth = app.screen.width * 0.15;
  const screenHeight = app.screen.height;

  // 1. Создаём контейнер для игры и задаём маску/границы
  const gameContainer = new Container();
  const gameScreen = new Rectangle(0, 0, gameWidth, screenHeight);

  const paddle = new Paddle(gameScreen);
  const ball = new Ball();
  const blocks = new Blocks(gameScreen);

  gameContainer.addChild(paddle, ball, ...blocks.blocks);
  stage.addChild(gameContainer);

  // 2. Панель статистики
  const statsScreen = new Rectangle(gameWidth, 0, statsWidth, screenHeight);
  const statsPanel = new StatsPanel(statsScreen, 'right');
  stage.addChild(statsPanel);

  // 3. Обработка клавиш
  const keys: Record<string, boolean> = {};
  window.addEventListener('keydown', (e) => (keys[e.code] = true));
  window.addEventListener('keyup', (e) => (keys[e.code] = false));

  let score = 0;
  let lives = 3;

  app.ticker.add(() => {
    paddle.update(keys, gameScreen);
    ball.update(paddle, gameScreen);
    const destroyed = blocks.checkCollision(ball, gameContainer);
    score += destroyed;
    statsPanel.updateStats(score, lives);
  });
}
