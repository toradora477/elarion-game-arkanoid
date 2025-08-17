import { Graphics, Rectangle } from 'pixi.js';
import { Paddle } from '..';

class Ball extends Graphics {
  public vx: number = 0;
  public vy: number = 0;
  private speed: number = 6;
  public attached: boolean = true;

  constructor() {
    super();
    this.beginFill(0xffffff);
    this.drawCircle(0, 0, 10);
    this.endFill();
  }

  public attachToPaddle(paddle: Paddle) {
    this.attached = true;
    this.vx = 0;
    this.vy = 0;
    this.x = paddle.x + paddle.width / 2;
    this.y = paddle.y - 10;
  }

  public launch() {
    if (this.attached) {
      this.attached = false;
      this.vx = this.speed * (Math.random() > 0.5 ? 1 : -1); // случайное направление
      this.vy = -this.speed;
    }
  }

  public update(paddle: Paddle, screen: Rectangle) {
    if (this.attached) {
      // Следует за платформой
      this.x = paddle.x + paddle.width / 2;
      this.y = paddle.y - 10;
      return;
    }

    this.x += this.vx;
    this.y += this.vy;

    // Столкновения
    if (this.x <= 10 || this.x >= screen.width - 10) this.vx *= -1;
    if (this.y <= 10) this.vy *= -1;

    // Платформа
    if (this.y + 10 >= paddle.y && this.x >= paddle.x && this.x <= paddle.x + paddle.width) {
      this.vy *= -1;
      this.y = paddle.y - 10;
    }

    // Упал вниз
    if (this.y > screen.height) {
      return 'missed'; // сигнал игре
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
