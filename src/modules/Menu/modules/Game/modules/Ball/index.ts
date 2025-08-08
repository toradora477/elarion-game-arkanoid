import { Graphics, Rectangle } from 'pixi.js';
import { Paddle } from '..';

class Ball extends Graphics {
  public vx: number;
  public vy: number;

  constructor() {
    super();
    this.beginFill(0xffffff);
    this.drawCircle(0, 0, 10);
    this.endFill();

    this.x = 400;
    this.y = 300;
    this.vx = 5;
    this.vy = -5;
  }

  public update(paddle: Paddle, screen: Rectangle) {
    this.x += this.vx;
    this.y += this.vy;

    // Столкновение со стенами
    if (this.x <= 10 || this.x >= screen.width - 10) {
      this.vx *= -1;
    }
    if (this.y <= 10) {
      this.vy *= -1;
    }

    // Столкновение с платформой
    if (this.y + 10 >= paddle.y && this.x >= paddle.x && this.x <= paddle.x + paddle.width) {
      this.vy *= -1;
      this.y = paddle.y - 10;
    }

    // Ресет, если упал вниз
    if (this.y > screen.height) {
      this.x = 400;
      this.y = 540;
      this.vx = 5;
      this.vy = -5;
    }
  }

  public bounceY() {
    this.vy *= -1;
  }
}

declare namespace Ball {
  interface Props {}
}

export default Ball;
