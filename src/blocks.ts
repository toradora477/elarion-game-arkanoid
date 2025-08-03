import { Graphics, Container } from 'pixi.js';

export function createBlocks() {
  const blocks: Graphics[] = [];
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
      blocks.push(block);
    }
  }

  return blocks;
}

export function checkBlockCollision(ball: Graphics & { x: number; y: number; vx: number; vy: number }, blocks: Graphics[], container: Container) {
  for (let i = blocks.length - 1; i >= 0; i--) {
    const block = blocks[i];
    if (ball.x > block.x && ball.x < block.x + block.width && ball.y > block.y && ball.y < block.y + block.height) {
      ball.vy *= -1;
      container.removeChild(block);
      blocks.splice(i, 1);
    }
  }
}
