import { Graphics, Container } from "pixi.js";

export function createBlocks(): Graphics[] {
  const blocks: Graphics[] = [];
  const rows = 5;
  const cols = 10;
  const blockWidth = 70;
  const blockHeight = 20;
  const spacing = 10;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const block = new Graphics();
      block.beginFill(0x00ffff);
      block.drawRect(0, 0, blockWidth, blockHeight);
      block.endFill();
      block.x = 50 + col * (blockWidth + spacing);
      block.y = 50 + row * (blockHeight + spacing);
      blocks.push(block);
    }
  }

  return blocks;
}

export function checkBlockCollision(ball: Graphics, blocks: Graphics[], container: Container) {
  for (let i = blocks.length - 1; i >= 0; i--) {
    const b = blocks[i];
    if (
      ball.x + 10 > b.x &&
      ball.x - 10 < b.x + b.width &&
      ball.y + 10 > b.y &&
      ball.y - 10 < b.y + b.height
    ) {
      container.removeChild(b);
      blocks.splice(i, 1);
      // Инвертируем направление по вертикали
      ball.y -= 10;
      break;
    }
  }
}
