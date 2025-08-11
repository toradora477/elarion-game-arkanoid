import { Application, Container, Graphics, TextStyle, Text } from 'pixi.js';
import { t } from '../../../utils';

class MenuView {
  private app: Application;
  private container: Container;
  private bgGraphics: Graphics;
  private particles: { x: number; y: number; radius: number; speed: number }[] = [];
  private glow: number = 0;

  private startText!: Text;
  private settingsText!: Text;
  private exitText!: Text;

  private startCallback: () => void = () => {};
  private settingsCallback: () => void = () => {};
  private exitCallback: () => void = () => {};

  constructor({ app }: { app: Application }) {
    this.app = app;
    this.container = new Container();
    this.bgGraphics = new Graphics();

    this.app.stage.addChild(this.container);

    this.createTitle();
    this.createStartButton();
    this.createSettingsButton();
    this.createExitButton();
    this.createBackgroundParticles();

    this.app.ticker.add(this.animateParticles, this);
    this.app.ticker.add(this.animateButtonGlow, this);
  }

  onStart(cb: () => void) {
    this.startCallback = cb;
  }

  onSettings(cb: () => void) {
    this.settingsCallback = cb;
  }

  onExit(cb: () => void) {
    this.exitCallback = cb;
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

    const titleText = new Text(t('menu.title'), titleStyle);
    titleText.anchor.set(0.5);
    titleText.position.set(this.app.screen.width / 2, this.app.screen.height / 3);
    this.container.addChild(titleText);
  }

  private createStartButton() {
    const style = new TextStyle({
      fill: '#ffffff',
      fontSize: 42,
      fontWeight: 'bold',
      stroke: '#00ffff',
      strokeThickness: 3,
    });

    this.startText = new Text(t('menu.start'), style);
    this.startText.anchor.set(0.5);
    this.startText.position.set(this.app.screen.width / 2, this.app.screen.height / 1.8);
    this.startText.interactive = true;
    // this.startText.buttonMode = true;

    this.startText.on('pointerdown', () => {
      this.startCallback();
    });

    this.container.addChild(this.startText);
  }

  private createSettingsButton() {
    const style = new TextStyle({
      fill: '#ffffff',
      fontSize: 32,
      fontWeight: 'bold',
      stroke: '#00ffff',
      strokeThickness: 2,
    });

    this.settingsText = new Text(t('menu.settings'), style);
    this.settingsText.anchor.set(0.5);
    this.settingsText.position.set(this.app.screen.width / 2, this.app.screen.height / 1.5);
    this.settingsText.interactive = true;
    // this.settingsText.buttonMode = true;

    this.settingsText.on('pointerdown', () => {
      this.settingsCallback();
    });

    this.container.addChild(this.settingsText);
  }

  private createExitButton() {
    const style = new TextStyle({
      fill: '#ffffff',
      fontSize: 32,
      fontWeight: 'bold',
      stroke: '#00ffff',
      strokeThickness: 2,
    });

    this.exitText = new Text(t('menu.exit'), style);
    this.exitText.anchor.set(0.5);
    this.exitText.position.set(this.app.screen.width / 2, this.app.screen.height / 1.3);
    this.exitText.interactive = true;
    // this.exitText.buttonMode = true;

    this.exitText.on('pointerdown', () => {
      this.exitCallback();
    });

    this.container.addChild(this.exitText);
  }

  private createBackgroundParticles() {
    this.container.addChildAt(this.bgGraphics, 0);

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

  destroy() {
    this.app.ticker.remove(this.animateParticles, this);
    this.app.ticker.remove(this.animateButtonGlow, this);
    this.app.stage.removeChild(this.container);
  }
}

declare namespace MenuView {
  interface Props {
    app: Application;
  }
}

export default MenuView;
