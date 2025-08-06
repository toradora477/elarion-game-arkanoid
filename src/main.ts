import * as PIXI from 'pixi.js';
import { initMenu } from './components/Menu';

const app = new PIXI.Application({
  resizeTo: window,
  backgroundColor: 0x000000,
});

document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.overflow = 'hidden';

document.body.appendChild(app.view as HTMLCanvasElement);

initMenu(app);
