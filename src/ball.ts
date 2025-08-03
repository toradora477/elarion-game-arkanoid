import { Graphics, Rectangle } from 'pixi.js';

// export type Ball = Graphics & { vx: number; vy: number };
export function createBall(): Ball {
  const ball = new Graphics() as Ball;

  ball.beginFill(0xffffff);
  ball.drawCircle(0, 0, 10);
  ball.endFill();

  ball.x = 400;
  ball.y = 300;

  // Добавляем свойства скорости
  ball.vx = 5;
  ball.vy = -5;

  return ball;
}

// @ts-ignore добавляем свойства динамически
interface Ball extends Graphics {
  vx: number;
  vy: number;
}

export function moveBall(ball: Ball, paddle: Graphics, blocks: Graphics[], screen: Rectangle) {
  ball.x += ball.vx;
  ball.y += ball.vy;

  // Столкновение с краями окна
  if (ball.x <= 10 || ball.x >= screen.width - 10) {
    ball.vx *= -1;
  }
  if (ball.y <= 10) {
    ball.vy *= -1;
  }

  // Столкновение с платформой
  const paddleRect = new Rectangle(paddle.x, paddle.y, 100, 20);
  if (ball.y + 10 >= paddle.y && ball.x >= paddle.x && ball.x <= paddle.x + 100) {
    ball.vy *= -1;
    ball.y = paddle.y - 10;
  }

  // Если мяч упал ниже экрана — reset position
  if (ball.y > screen.height) {
    ball.x = 400;
    ball.y = 540;
    ball.vx = 5;
    ball.vy = -5;
  }
}
