import { Graphics, Container } from 'pixi.js';
import { Ball } from '..';

  class Blocks {
  public blocks: Graphics[] = [];

  constructor() {
    const rows = 5;
    const cols = 10;
    const blockWidth = 70;
    const blockHeight = 20;
    const padding = 10;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const block = new Graphics();
        block.beginFill(0x00ff00);
        block.drawRect(0, 0, blockWidth, blockHeight);
        block.endFill();
        block.x = col * (blockWidth + padding) + 35;
        block.y = row * (blockHeight + padding) + 50;
        this.blocks.push(block);
      }
    }
  }

  public checkCollision(ball: Ball, container: Container) {
    for (let i = this.blocks.length - 1; i >= 0; i--) {
      const block = this.blocks[i];
      if (
        ball.x > block.x &&
        ball.x < block.x + block.width &&
        ball.y > block.y &&
        ball.y < block.y + block.height
      ) {
        ball.bounceY();
        container.removeChild(block);
        this.blocks.splice(i, 1);
      }
    }
  }
}

export default Blocks;