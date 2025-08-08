import { Application, Container, Graphics, TextStyle, Text } from 'pixi.js';
import { Game } from './modules';

class Menu {
  private app: Application;
  private menuContainer: Container;
  private bgGraphics: Graphics;
  private particles: { x: number; y: number; radius: number; speed: number }[] = [];
  private glow: number = 0;

  constructor({ app }: Menu.Props) {
    this.app = app;
    this.menuContainer = new Container();
    this.bgGraphics = new Graphics();

    this.app.stage.addChild(this.menuContainer);

    this.createTitle();
    this.createStartButton();
    this.createBackgroundParticles();

    this.app.ticker.add(this.animateParticles.bind(this));
    this.app.ticker.add(this.animateButtonGlow.bind(this));
  }

  private createTitle() {
    const titleStyle = new TextStyle({
      fill: ['#ffffff', '#00ffff'],
      fontSize: 72,
      fontWeight: 'bold',
      dropShadow: true,
      dropShadowColor: '#0ff',
      dropShadowBlur: 8,
    });

    const titleText = new Text('ARKANOID', titleStyle);
    titleText.anchor.set(0.5);
    titleText.position.set(this.app.screen.width / 2, this.app.screen.height / 3);
    this.menuContainer.addChild(titleText);
  }

  private createStartButton() {
    const buttonStyle = new TextStyle({
      fill: '#ffffff',
      fontSize: 42,
      fontWeight: 'bold',
      stroke: '#00ffff',
      strokeThickness: 3,
    });

    const startText = new Text('Start Game', buttonStyle);
    startText.anchor.set(0.5);
    startText.position.set(this.app.screen.width / 2, this.app.screen.height / 1.8);
    startText.interactive = true;
    // startText.buttonMode = true;

    startText.on('pointerdown', () => {
      this.destroy();
      new Game({ app: this.app });
    });

    this.menuContainer.addChild(startText);
    this.startText = startText;
  }

  private startText!: Text;

  private createBackgroundParticles() {
    this.menuContainer.addChildAt(this.bgGraphics, 0);

    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: Math.random() * this.app.screen.width,
        y: Math.random() * this.app.screen.height,
        radius: Math.random() * 2 + 1,
        speed: Math.random() * 0.5 + 0.2,
      });
    }
  }

  private animateParticles() {
    this.bgGraphics.clear();
    this.bgGraphics.beginFill(0x00ffff, 0.1);

    for (const p of this.particles) {
      p.y += p.speed;
      if (p.y > this.app.screen.height) p.y = 0;
      this.bgGraphics.drawCircle(p.x, p.y, p.radius);
    }

    this.bgGraphics.endFill();
  }

  private animateButtonGlow() {
    this.glow += 0.05;
    const scale = 1 + Math.sin(this.glow) * 0.05;
    this.startText.scale.set(scale);
  }

  private destroy() {
    this.app.ticker.remove(this.animateParticles.bind(this));
    this.app.ticker.remove(this.animateButtonGlow.bind(this));
    this.app.stage.removeChild(this.menuContainer);
  }
}

declare namespace Menu {
  interface Props {
    app: Application;
  }
}

export default Menu;
