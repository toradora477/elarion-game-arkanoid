import { Graphics, Rectangle } from 'pixi.js';
import { GAME_WIDTH, PADDLE_WIDTH, PADDLE_HEIGHT } from '../../constants/gameConfig';

export class Paddle extends Graphics {
  vx: number = 0;
  speed: number = 10;

  constructor() {
    super();
    this.beginFill(0xffffff);
    this.drawRect(0, 0, PADDLE_WIDTH, PADDLE_HEIGHT);
    this.endFill();

    this.x = (GAME_WIDTH - PADDLE_WIDTH) / 2;
    this.y = 550;
  }

  update(keys: Record<string, boolean>, screen: Rectangle) {
    if (keys['ArrowLeft']) {
      this.vx = -this.speed;
    } else if (keys['ArrowRight']) {
      this.vx = this.speed;
    } else {
      this.vx = 0;
    }

    this.x += this.vx;

    // Ограничение по краям экрана
    if (this.x < 0) this.x = 0;
    if (this.x + PADDLE_WIDTH > screen.width) this.x = screen.width - PADDLE_WIDTH;
  }
}

export default Paddle;