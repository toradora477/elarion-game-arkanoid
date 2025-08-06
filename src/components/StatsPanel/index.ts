import { Container, Graphics, Text, TextStyle, Rectangle } from 'pixi.js';

type Side = 'left' | 'right';

class StatsPanel extends Container {
  background: Graphics;
  border: Graphics;

  scoreText: Text;
  livesText: Text;
  levelText: Text;
  timeText: Text;
  highScoreText: Text;

  constructor(screen: Rectangle, side: Side = 'right') {
    super();

    const panelWidth = screen.width;
    const panelHeight = screen.height;

    // Фон
    this.background = new Graphics();
    this.background.beginFill(0x1e1e1e);
    this.background.drawRect(0, 0, panelWidth, panelHeight);
    this.background.endFill();
    this.addChild(this.background);

    // Рамка
    this.border = new Graphics();
    this.border.lineStyle(2, 0xffffff, 0.2);
    this.border.drawRect(0, 0, panelWidth, panelHeight);
    this.addChild(this.border);

    // Расположение панели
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
    const title = new Text('STATS', titleStyle);
    title.anchor.set(0.5, 0);
    title.position.set(panelWidth / 2, 20);
    this.addChild(title);

    // Тексты
    this.scoreText = new Text('Score: 0', textStyle);
    this.livesText = new Text('Lives: 3', textStyle);
    this.levelText = new Text('Level: 1', textStyle);
    this.timeText = new Text('Time: 0s', textStyle);
    this.highScoreText = new Text('High Score: 0', textStyle);

    const texts = [this.scoreText, this.livesText, this.levelText, this.timeText, this.highScoreText];

    // Расположение и выравнивание
    texts.forEach((text, index) => {
      text.anchor.set(0.5, 0);
      text.position.set(panelWidth / 2, 70 + index * 40);
      this.addChild(text);
    });
  }

  updateStats(score: number, lives: number, level: number = 1, time: number = 0, highScore: number = 0) {
    this.scoreText.text = `Score: ${score}`;
    this.livesText.text = `Lives: ${lives}`;
    this.levelText.text = `Level: ${level}`;
    this.timeText.text = `Time: ${time}s`;
    this.highScoreText.text = `High Score: ${highScore}`;
  }
}

export default StatsPanel;
