import { Graphics, Rectangle } from "pixi.js";

/**
 * Создаёт платформу (paddle)
 */
export function createPaddle(): Graphics {
  const paddle = new Graphics();
  paddle.beginFill(0xffffff); // белый цвет
  paddle.drawRect(0, 0, 100, 20); // ширина 100, высота 20
  paddle.endFill();
  paddle.x = 350; // стартовая позиция по X
  paddle.y = 550; // внизу экрана
  paddle.hitArea = new Rectangle(0, 0, 100, 20); // хитбокс
  return paddle;
}

/**
 * Обрабатывает движение платформы по нажатию клавиш
 */
export function movePaddle(
  paddle: Graphics,
  keys: Record<string, boolean>,
  screen: { width: number }
) {
  const speed = 6;

  if (keys["ArrowLeft"]) paddle.x -= speed;
  if (keys["ArrowRight"]) paddle.x += speed;

  // Ограничение по границам экрана
  if (paddle.x < 0) paddle.x = 0;
  if (paddle.x + paddle.width > screen.width) {
    paddle.x = screen.width - paddle.width;
  }
}
