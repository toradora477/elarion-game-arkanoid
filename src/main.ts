import { Application } from 'pixi.js';
import { Menu } from './modules';

const app = new Application({
  resizeTo: window,
  backgroundColor: 0x000000,
});

document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.overflow = 'hidden';

document.body.appendChild(app.view as HTMLCanvasElement);

// Создаем меню
new Menu({ app });
