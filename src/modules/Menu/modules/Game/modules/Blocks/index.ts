import { Graphics, Container, Rectangle } from 'pixi.js';
import { Ball } from '..';

class Blocks {
  public blocks: Graphics[] = [];

  constructor({ screen }: Blocks.Props) {
    const rows = 5;

    // Расчёт параметров в зависимости от ширины экрана
    const padding = 10;
    const cols = 12; // можно сделать динамическим, но фиксированное число проще контролировать
    const totalPadding = padding * (cols - 1);
    const blockWidth = (screen.width - totalPadding - 2 * padding) / cols;
    const blockHeight = 25;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const block = new Graphics();
        block.beginFill(0x00ff00);
        block.drawRect(0, 0, blockWidth, blockHeight);
        block.endFill();

        block.x = padding + col * (blockWidth + padding);
        block.y = 50 + row * (blockHeight + padding);

        this.blocks.push(block);
      }
    }
  }

  public checkCollision(ball: Ball, container: Container): number {
    let destroyed = 0;

    for (let i = this.blocks.length - 1; i >= 0; i--) {
      const block = this.blocks[i];
      if (ball.x > block.x && ball.x < block.x + block.width && ball.y > block.y && ball.y < block.y + block.height) {
        ball.bounceY();
        container.removeChild(block);
        this.blocks.splice(i, 1);
        destroyed++;
      }
    }

    return destroyed;
  }
}

declare namespace Blocks {
  interface Props {
    screen: Rectangle;
  }
}

export default Blocks;
