import { Application } from "pixi.js";
import { initGame } from "./game";

const app = new Application({
  width: 800,
  height: 600,
  backgroundColor: 0x000000,
});

document.body.appendChild(app.view as HTMLCanvasElement);

// Инициализируем игру
initGame(app);