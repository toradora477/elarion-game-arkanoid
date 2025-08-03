import * as PIXI from 'pixi.js';
import { initGame } from './game';

const app = new PIXI.Application({
  width: 800,
  height: 600,
  backgroundColor: 0x000000,
});

document.body.appendChild(app.view as unknown as HTMLCanvasElement);

initGame(app);
