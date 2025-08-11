import { Application, Container, Rectangle } from 'pixi.js';
import { Blocks, Ball, Paddle, StatsPanel } from './modules';

export class Game {
  private app: Application;
  private stage: Container;
  private gameContainer: Container;
  private gameScreen: Rectangle;
  private statsScreen: Rectangle;
  private paddle: Paddle;
  private ball: Ball;
  private blocks: Blocks;
  private statsPanel: StatsPanel;
  private keys: Record<string, boolean> = {};
  private score: number = 0;
  private lives: number = 3;
  private onCloseCallback: () => void;

  constructor({ app, onClose }: Game.Props) {
    this.app = app;
    this.stage = app.stage;
    this.onCloseCallback = onClose;

    const gameWidth = this.app.screen.width * 0.85;
    const statsWidth = this.app.screen.width * 0.15;
    const screenHeight = this.app.screen.height;

    this.gameScreen = new Rectangle(0, 0, gameWidth, screenHeight);
    this.statsScreen = new Rectangle(gameWidth, 0, statsWidth, screenHeight);

    this.gameContainer = new Container();
    this.stage.addChild(this.gameContainer);

    this.paddle = new Paddle({ screen: this.gameScreen });
    this.ball = new Ball();
    this.blocks = new Blocks({ screen: this.gameScreen });

    this.gameContainer.addChild(this.paddle, this.ball, ...this.blocks.blocks);

    this.statsPanel = new StatsPanel({ screen: this.statsScreen, side: 'right' });
    this.stage.addChild(this.statsPanel);

    this.setupKeyboardControls();
    this.startGameLoop();

    //  this.ui.onClose(() => {
    //    this.destroy();
    //    this.onCloseCallback(this.settings);
    //  });
  }

  private setupKeyboardControls() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });
  }

  private startGameLoop() {
    this.app.ticker.add(this.update.bind(this));
  }

  private update() {
    this.paddle.update(this.keys, this.gameScreen);
    this.ball.update(this.paddle, this.gameScreen);

    const destroyed = this.blocks.checkCollision(this.ball, this.gameContainer);
    this.score += destroyed;

    this.statsPanel.updateStats(this.score, this.lives);
  }
}

declare namespace Game {
  interface Props {
    app: Application;
    onClose: () => void;
  }
}

export default Game;
