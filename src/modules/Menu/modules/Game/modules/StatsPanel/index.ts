import { Container, Rectangle } from 'pixi.js';

import { t } from '../../../../../../utils';
import StatsPanelView from './view';

class StatsPanel extends Container {
  view: StatsPanelView;
  private elapsedTime = 0;
  private isRunning = false;
  private onBackCallback: () => void;

  constructor({ screen, side = 'right', onBack }: StatsPanel.Props) {
    super();

    this.view = new StatsPanelView({ screen });
    this.addChild(this.view);

    this.onBackCallback = onBack;

    // Кнопки (но теперь логика по сути в Game)
    this.view.startButton.on('pointerdown', () => this.start());
    this.view.stopButton.on('pointerdown', () => this.stop());
    this.view.resetButton.on('pointerdown', () => this.reset());
    this.view.backButton.on('pointerdown', () => this.back());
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
    this.view.timeText.text = `${t('statsPanel.time')}: 0s`;
  }

  back() {
    this.isRunning = false;
    this.onBackCallback();
  }

  update(delta: number) {
    if (this.isRunning) {
      this.elapsedTime += delta / 60; // PIXI delta ≈ кадры, делим на 60 для секунд
      this.view.timeText.text = `${t('statsPanel.time')}: ${this.elapsedTime.toFixed(1)}s`;
    }
  }

  updateStats(score: number, lives: number, level: number = 1, highScore: number = 0) {
    this.view.scoreText.text = `${t('statsPanel.score')}: ${score}`;
    this.view.livesText.text = `${t('statsPanel.lives')}: ${lives}`;
    this.view.levelText.text = `${t('statsPanel.level')}: ${level}`;
    this.view.highScoreText.text = `${t('statsPanel.highScore')}: ${highScore}`;
  }
}

declare namespace StatsPanel {
  interface Props {
    screen: Rectangle;
    side?: Side;
    onBack: () => void;
  }

  type Side = 'left' | 'right';
}

export default StatsPanel;
