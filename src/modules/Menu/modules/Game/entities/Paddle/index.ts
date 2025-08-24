import { Graphics, Rectangle } from 'pixi.js';
import { KEYS, GAME_CONFIG } from '../../../../../../constants';

class Paddle extends Graphics {
  vx: number = 0;
  speed: number = 0;
  maxSpeed: number = 12;
  acceleration: number = 1;
  friction: number = 0.9;

  targetX: number | null = null;

  controlMode: 'mouse' | 'keyboard' = 'mouse';

  constructor({ screen }: Paddle.Props) {
    super();

    this.beginFill(0xffffff);
    this.drawRect(0, 0, GAME_CONFIG.PADDLE.WIDTH, GAME_CONFIG.PADDLE.HEIGHT);
    this.endFill();

    this.x = (screen.width - GAME_CONFIG.PADDLE.WIDTH) / 2;
    this.y = screen.height - GAME_CONFIG.PADDLE.HEIGHT * 2;

    // 👉 Обработка мыши
    window.addEventListener('mousemove', (e) => {
      const canvasRect = (e.target as HTMLCanvasElement).getBoundingClientRect();
      const mouseX = e.clientX - canvasRect.left;
      this.targetX = mouseX - GAME_CONFIG.PADDLE.WIDTH / 2;
      this.controlMode = 'mouse';
    });

    // 👉 Обработка клавиш — переключаем режим
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      const KEYBOARD_KEYS = [KEYS.ARROW_LEFT, KEYS.ARROW_RIGHT, KEYS.KEY_A, KEYS.KEY_D];
      if (KEYBOARD_KEYS.includes(code as KEYS)) {
        this.controlMode = 'keyboard';
      }
    });
  }

  update(keys: Record<string, boolean>, screen: Rectangle) {
    // ======== Управление клавишами ========
    if (this.controlMode === 'keyboard') {
      const moveLeft = keys[KEYS.ARROW_LEFT] || keys[KEYS.KEY_A];
      const moveRight = keys[KEYS.ARROW_RIGHT] || keys[KEYS.KEY_D];

      if (moveLeft) {
        this.vx -= this.acceleration;
      } else if (moveRight) {
        this.vx += this.acceleration;
      } else {
        this.vx *= this.friction;
      }

      this.vx = Math.max(-this.maxSpeed, Math.min(this.vx, this.maxSpeed));
      this.x += this.vx;
    }

    // ======== Управление мышью ========
    if (this.controlMode === 'mouse' && this.targetX !== null) {
      this.x += (this.targetX - this.x) * 0.2;
    }

    // Границы
    if (this.x < 0) this.x = 0;
    if (this.x + GAME_CONFIG.PADDLE.WIDTH > screen.width) {
      this.x = screen.width - GAME_CONFIG.PADDLE.WIDTH;
    }

    // Обновление Y
    this.y = screen.height - GAME_CONFIG.PADDLE.HEIGHT * 2;
  }
}

declare namespace Paddle {
  interface Props {
    screen: Rectangle;
  }
}

export default Paddle;
