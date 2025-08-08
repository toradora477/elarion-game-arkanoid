import { Container, Rectangle } from 'pixi.js';
import StatsPanelView from './View';

type Side = 'left' | 'right';

class StatsPanel extends Container {
  view: StatsPanelView;
  private elapsedTime = 0;
  private isRunning = false;

  constructor(screen: Rectangle, side: Side = 'right') {
    super();

    this.view = new StatsPanelView(screen);
    this.addChild(this.view); // чтобы view стало дочерним элементом

    this.view.startButton.on('pointerdown', () => this.start());
    this.view.stopButton.on('pointerdown', () => this.stop());
    this.view.resetButton.on('pointerdown', () => this.reset());
  }

  start() {
    this.isRunning = true;
  }

  stop() {
    this.isRunning = false;
  }

  reset() {
    this.isRunning = false;
    this.elapsedTime = 0;
    this.view.timeText.text = 'Time: 0s';
  }

  update(delta: number) {
    if (this.isRunning) {
      this.elapsedTime += delta / 60;
      this.view.timeText.text = `Time: ${this.elapsedTime.toFixed(1)}s`;
    }
  }

  updateStats(score: number, lives: number, level: number = 1, highScore: number = 0) {
    this.view.scoreText.text = `Score: ${score}`;
    this.view.livesText.text = `Lives: ${lives}`;
    this.view.levelText.text = `Level: ${level}`;
    this.view.highScoreText.text = `High Score: ${highScore}`;
  }
}

export default StatsPanel;
