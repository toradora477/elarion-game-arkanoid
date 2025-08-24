import { Graphics, Container, Rectangle } from "pixi.js";
import { Ball } from "..";
import { LevelScheme, BlockType } from "../../../../../../levels";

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

    const layout = level.layout;
    const rows = layout.length;
    const cols = layout[0].length;

    const padding = 10;
    const totalPadding = padding * (cols - 1);
    const blockWidth = (this.screen.width - totalPadding - 2 * padding) / cols;
    const blockHeight = 25;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const type = layout[row][col];
        if (type === BlockType.Empty) continue; // пропускаем пустое место

        const block = new Graphics();

        switch (type) {
          case BlockType.Normal:
            block.beginFill(0x00ff00);
            break;
          case BlockType.Strong:
            block.beginFill(0xffa500);
            break;
          case BlockType.Unbreakable:
            block.beginFill(0x808080);
            break;
          case BlockType.Bonus:
            block.beginFill(0x0000ff);
            break;
        }

        block.drawRect(0, 0, blockWidth, blockHeight);
        block.endFill();

        block.x = padding + col * (blockWidth + padding);
        block.y = 50 + row * (blockHeight + padding);

        // сохраняем в объект (можно расширить в будущем)
        (block as any).blockType = type;
        (block as any).hp = type === BlockType.Strong ? 2 : 1; // у "Strong" два удара

        this.blocks.push(block);
        container.addChild(block);
      }
    }
  }

  public checkCollision(ball: Ball, container: Container): number {
    let destroyed = 0;

    for (let i = this.blocks.length - 1; i >= 0; i--) {
      const block = this.blocks[i];

      if (
        ball.x > block.x &&
        ball.x < block.x + block.width &&
        ball.y > block.y &&
        ball.y < block.y + block.height
      ) {
        ball.bounceY();

        // если блок разрушаемый
        if ((block as any).blockType !== BlockType.Unbreakable) {
          (block as any).hp--;

          if ((block as any).hp <= 0) {
            container.removeChild(block);
            this.blocks.splice(i, 1);
            destroyed++;
          }
        }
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
