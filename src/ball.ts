import { Graphics, Container } from "pixi.js";

let vx = 4;
let vy = -4;

export function createBall(): Graphics {
  const ball = new Graphics();
  ball.beginFill(0xff0000);
  ball.drawCircle(0, 0, 10);
  ball.endFill();
  ball.x = 400;
  ball.y = 300;
  return ball;
}

export function moveBall(ball: Graphics, paddle: Graphics, blocks: Graphics[], screen: any) {
  ball.x += vx;
  ball.y += vy;

  // Стенки
  if (ball.x < 10 || ball.x > screen.width - 10) vx *= -1;
  if (ball.y < 10) vy *= -1;

  // Платформа
  if (
    ball.y + 10 >= paddle.y &&
    ball.x >= paddle.x &&
    ball.x <= paddle.x + paddle.width &&
    ball.y <= paddle.y + paddle.height
  ) {
    vy *= -1;
    ball.y = paddle.y - 10;
  }

  // Падение
  if (ball.y > screen.height) {
    ball.x = 400;
    ball.y = 300;
    vx = 4;
    vy = -4;
  }
}
