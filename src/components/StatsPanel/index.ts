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

  startButton: Container;

  private elapsedTime: number = 0;
  private isRunning: boolean = false;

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

    // Позиция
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

    texts.forEach((text, index) => {
      text.anchor.set(0.5, 0);
      text.position.set(panelWidth / 2, 70 + index * 40);
      this.addChild(text);
    });

    // Кнопка запуска
    this.startButton = this.createStartButton(panelWidth / 2, panelHeight - 80);
    this.addChild(this.startButton);
  }

  private createStartButton(x: number, y: number): Container {
    const button = new Container();

    const bg = new Graphics();
    bg.beginFill(0x00aa00);
    bg.drawRoundedRect(-60, -20, 120, 40, 10);
    bg.endFill();

    const label = new Text(
      'Start',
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
    // button.buttonMode = true;

    button.on('pointerdown', this.startTimer.bind(this));

    return button;
  }

  private startTimer() {
    this.isRunning = true;
  }

  public update(delta: number) {
    if (this.isRunning) {
      this.elapsedTime += delta / 60; // delta идёт в тиках, переводим в секунды
      this.timeText.text = `Time: ${this.elapsedTime.toFixed(1)}s`;
    }
  }

  public resetTimer() {
    this.elapsedTime = 0;
    this.timeText.text = `Time: 0s`;
    this.isRunning = false;
  }

  public updateStats(score: number, lives: number, level: number = 1, time?: number, highScore: number = 0) {
    this.scoreText.text = `Score: ${score}`;
    this.livesText.text = `Lives: ${lives}`;
    this.levelText.text = `Level: ${level}`;
    this.highScoreText.text = `High Score: ${highScore}`;

    if (time !== undefined) {
      this.elapsedTime = time;
      this.timeText.text = `Time: ${time.toFixed(1)}s`;
    }
  }
}

export default StatsPanel;
