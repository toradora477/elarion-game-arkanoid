import * as PIXI from 'pixi.js';
import { initGame } from '../../game';

export function initMenu(app: PIXI.Application) {
  const stage = app.stage;
  const menuContainer = new PIXI.Container();
  stage.addChild(menuContainer);

  // ===== Название игры =====
  const titleStyle = new PIXI.TextStyle({
    fill: ['#ffffff', '#00ffff'],
    fontSize: 72,
    fontWeight: 'bold',
    dropShadow: true,
    dropShadowColor: '#0ff',
    dropShadowBlur: 8,
  });

  const titleText = new PIXI.Text('ARKANOID', titleStyle);
  titleText.anchor.set(0.5);
  titleText.position.set(app.screen.width / 2, app.screen.height / 3);
  menuContainer.addChild(titleText);

  // ===== Кнопка "Start Game" =====
  const buttonStyle = new PIXI.TextStyle({
    fill: '#ffffff',
    fontSize: 42,
    fontWeight: 'bold',
    stroke: '#00ffff',
    strokeThickness: 3,
  });

  const startText = new PIXI.Text('Start Game', buttonStyle);
  startText.anchor.set(0.5);
  startText.position.set(app.screen.width / 2, app.screen.height / 1.8);
  startText.interactive = true;
  // startText.buttonMode = true;

  startText.on('pointerdown', () => {
    stage.removeChild(menuContainer);
    initGame(app);
  });

  // ===== Анимация свечения кнопки =====
  let glow = 0;
  app.ticker.add(() => {
    glow += 0.05;
    const scale = 1 + Math.sin(glow) * 0.05;
    startText.scale.set(scale);
  });

  menuContainer.addChild(startText);

  // ===== Фоновая анимация =====
  const bgGraphics = new PIXI.Graphics();
  menuContainer.addChildAt(bgGraphics, 0);

  const particles: { x: number; y: number; radius: number; speed: number }[] = [];

  for (let i = 0; i < 50; i++) {
    particles.push({
      x: Math.random() * app.screen.width,
      y: Math.random() * app.screen.height,
      radius: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.2,
    });
  }

  app.ticker.add(() => {
    bgGraphics.clear();
    bgGraphics.beginFill(0x00ffff, 0.1);

    for (const p of particles) {
      p.y += p.speed;
      if (p.y > app.screen.height) p.y = 0;
      bgGraphics.drawCircle(p.x, p.y, p.radius);
    }

    bgGraphics.endFill();
  });
}
