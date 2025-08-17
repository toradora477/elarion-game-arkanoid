import { Graphics, Container, Rectangle } from 'pixi.js';
import { Ball } from '..';
import { LevelScheme } from '../../levels';

class Blocks {
  public blocks: Graphics[] = [];
  private screen: Rectangle;

  constructor({ screen }: Blocks.Props) {
    this.screen = screen;
  }

  public loadLevel(level: LevelScheme, container: Container) {
    // очищаем старые блоки
    this.blocks.forEach((b) => container.removeChild(b));
    this.blocks = [];

    const rows = level.length;
    const cols = level[0].length;

    const padding = 10;
    const totalPadding = padding * (cols - 1);
    const blockWidth = (this.screen.width - totalPadding - 2 * padding) / cols;
    const blockHeight = 25;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (level[row][col] === 0) continue; // пропускаем пустое место

        const block = new Graphics();
        block.beginFill(0x00ff00); // цвет можно сделать зависимым от level[row][col]
        block.drawRect(0, 0, blockWidth, blockHeight);
        block.endFill();

        block.x = padding + col * (blockWidth + padding);
        block.y = 50 + row * (blockHeight + padding);

        this.blocks.push(block);
        container.addChild(block);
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
  export interface Props {
    screen: Rectangle;
  }
}

export default Blocks;
