import { Container, Graphics, Text, TextStyle, Rectangle } from 'pixi.js';

import { t } from '../../../../../../../utils';

class StatsPanelView extends Container {
  background: Graphics;
  border: Graphics;

  scoreText: Text;
  livesText: Text;
  levelText: Text;
  timeText: Text;
  highScoreText: Text;

  startButton: Container;
  stopButton: Container;
  resetButton: Container;

  constructor({ screen }: StatsPanelView.Props) {
    super();

    const panelWidth = screen.width;
    const panelHeight = screen.height;

    // Фон
    this.background = new Graphics().beginFill(0x1e1e1e).drawRect(0, 0, panelWidth, panelHeight).endFill();
    this.addChild(this.background);

    // Рамка
    this.border = new Graphics().lineStyle(2, 0xffffff, 0.2).drawRect(0, 0, panelWidth, panelHeight);
    this.addChild(this.border);

    this.position.set(screen.x, screen.y);

    const titleStyle = new TextStyle({
      fill: '#00ffcc',
      fontSize: 26,
      fontWeight: 'bold',
      align: 'center',
    });

    const textStyle = new TextStyle({
      fill: '#ffffff',
      fontSize: 20,
      align: 'center',
    });

    // Заголовок
    const title = new Text(t('statsPanel.title'), titleStyle);
    title.anchor.set(0.5, 0);
    title.position.set(panelWidth / 2, 20);
    this.addChild(title);

    // Тексты
    this.scoreText = new Text(`${t('statsPanel.score')}: 0`, textStyle);
    this.livesText = new Text(`${t('statsPanel.lives')}: 3`, textStyle);
    this.levelText = new Text(`${t('statsPanel.level')}: 1`, textStyle);
    this.timeText = new Text(`${t('statsPanel.time')}: 0s`, textStyle);
    this.highScoreText = new Text(`${t('statsPanel.highScore')}: 0`, textStyle);

    const texts = [this.scoreText, this.livesText, this.levelText, this.timeText, this.highScoreText];
    texts.forEach((text, index) => {
      text.anchor.set(0.5, 0);
      text.position.set(panelWidth / 2, 70 + index * 40);
      this.addChild(text);
    });

    // Кнопки
    const buttonY = panelHeight - 140;
    this.startButton = this.createButton(t('statsPanel.buttons.start'), 0x00aa00, panelWidth / 2, buttonY);
    this.stopButton = this.createButton(t('statsPanel.buttons.stop'), 0xaa0000, panelWidth / 2, buttonY + 50);
    this.resetButton = this.createButton(t('statsPanel.buttons.reset'), 0x0000aa, panelWidth / 2, buttonY + 100);

    this.addChild(this.startButton, this.stopButton, this.resetButton);
  }

  private createButton(labelText: string, color: number, x: number, y: number): Container {
    const button = new Container();

    const bg = new Graphics().beginFill(color).drawRoundedRect(-60, -20, 120, 40, 10).endFill();

    const label = new Text(
      labelText,
      new TextStyle({
        fill: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
      }),
    );
    label.anchor.set(0.5);

    button.addChild(bg, label);
    button.position.set(x, y);
    button.interactive = true;

    return button;
  }
}

declare namespace StatsPanelView {
  interface Props {
    screen: Rectangle;
  }
}

export default StatsPanelView;
