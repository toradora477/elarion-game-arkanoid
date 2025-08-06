import { Container, Graphics, Text, TextStyle, Rectangle } from 'pixi.js';

type Side = 'left' | 'right';

export class StatsPanel extends Container {
  background: Graphics;
  scoreText: Text;
  livesText: Text;

  constructor(screen: Rectangle, side: Side = 'right') {
    super();

    const panelWidth = screen.width;
    const panelHeight = screen.height;

    this.background = new Graphics();
    this.background.beginFill(0x1e1e1e);
    this.background.drawRect(0, 0, panelWidth, panelHeight);
    this.background.endFill();

    const x = side === 'right' ? screen.width - panelWidth : 0;
    this.position.set(screen.x, screen.y);

    this.addChild(this.background);

    const textStyle = new TextStyle({
      fill: '#ffffff',
      fontSize: 18,
    });

    this.scoreText = new Text('Score: 0', textStyle);
    this.livesText = new Text('Lives: 3', textStyle);

    this.scoreText.position.set(20, 30);
    this.livesText.position.set(20, 70);

    this.addChild(this.scoreText, this.livesText);
  }

  updateStats(score: number, lives: number) {
    this.scoreText.text = `Score: ${score}`;
    this.livesText.text = `Lives: ${lives}`;
  }
}
