import { Graphics, Rectangle } from 'pixi.js';

export function createPaddle(): Graphics & { vx: number } {
  const paddle = new Graphics() as Graphics & { vx: number };
  paddle.beginFill(0xffffff);
  paddle.drawRect(0, 0, 100, 20);
  paddle.endFill();
  paddle.x = 350;
  paddle.y = 550;
  paddle.vx = 0;
  return paddle;
}

export function movePaddle(paddle: Graphics & { vx: number }, keys: Record<string, boolean>, screen: Rectangle) {
  const speed = 10;
  if (keys['ArrowLeft']) {
    paddle.vx = -speed;
  } else if (keys['ArrowRight']) {
    paddle.vx = speed;
  } else {
    paddle.vx = 0;
  }

  paddle.x += paddle.vx;

  // Ограничение по краям экрана
  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + 100 > screen.width) paddle.x = screen.width - 100;
}
