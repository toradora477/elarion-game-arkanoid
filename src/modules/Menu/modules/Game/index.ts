import { Application, Container, Rectangle } from 'pixi.js';
import { Blocks, Ball, Paddle } from './entities';
import { StatsPanel } from './modules';
import { levels } from '../../../../levels';
import { audioManager } from '../../../../audio';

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
  private levelIndex: number = 0;

  private running: boolean = false;
  private paused: boolean = false;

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
    this.blocks.loadLevel(levels[this.levelIndex], this.gameContainer);

    this.gameContainer.addChild(this.paddle, this.ball, ...this.blocks.blocks);

    this.statsPanel = new StatsPanel({
      screen: this.statsScreen,
      side: 'right',
      onBack: () => this.exitToMenu(),
    });
    this.stage.addChild(this.statsPanel);

    this.setupKeyboardControls();
    this.startGameLoop();

    // * --- Music ---
    audioManager.stop(); // останавливаем, если игра играла что-то
    audioManager.play('game');

    // В начале шар прикреплён
    this.ball.attachToPaddle(this.paddle);

    // Пробрасываем управление кнопками
    this.statsPanel.view.startButton.on('pointerdown', () => this.start());
    this.statsPanel.view.stopButton.on('pointerdown', () => this.pause());
    this.statsPanel.view.resetButton.on('pointerdown', () => this.reset());
  }

  private exitToMenu() {
    this.running = false;
    this.paused = false;
    this.app.stage.removeChildren(); // очистим сцену
    audioManager.stop();
    this.onCloseCallback(); // вызываем переданный коллбек
  }

  private setupKeyboardControls() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;

      if (e.code === 'Space' && !this.running) {
        this.start();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });
  }

  private startGameLoop() {
    this.app.ticker.add(this.update.bind(this));
  }

  private start() {
    if (!this.running) {
      this.running = true;
      this.statsPanel.start();
      this.ball.launch();
    } else if (this.paused) {
      this.paused = false;
      this.statsPanel.start();
    }
  }

  private pause() {
    this.paused = true;
    this.statsPanel.stop();
  }

  private reset() {
    this.score = 0;
    this.lives = 3;
    this.running = false;
    this.paused = false;
    this.ball.attachToPaddle(this.paddle);

    this.statsPanel.reset();
    this.statsPanel.updateStats(this.score, this.lives);

    this.levelIndex = 0;
    this.blocks.loadLevel(levels[this.levelIndex], this.gameContainer);
  }

  private update(delta: number) {
    if (this.paused) return;

    if (this.running) {
      this.statsPanel.update(delta);
    }

    this.paddle.update(this.keys, this.gameScreen);
    const result = this.ball.update(this.paddle, this.gameScreen);

    if (result === 'missed') {
      this.lives--;
      if (this.lives > 0) {
        this.running = false;
        this.statsPanel.stop();
        this.ball.attachToPaddle(this.paddle);
      } else {
        console.log('Game Over');
        this.reset();
      }
    }

    if (this.blocks.blocks.length === 0) {
      this.levelIndex++;
      if (this.levelIndex < levels.length) {
        this.blocks.loadLevel(levels[this.levelIndex], this.gameContainer);
        this.running = false;
        this.ball.attachToPaddle(this.paddle);
        this.statsPanel.stop();
      } else {
        console.log('You Win!');
        this.reset();
      }
    }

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
