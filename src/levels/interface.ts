// Тип блока
export enum BlockType {
  Empty = 0,
  Normal = 1,
  Strong = 2,
  Unbreakable = 3,
  Bonus = 4,
}
// Схема уровня
export interface LevelScheme {
  id: number;
  name: string;
  layout: BlockType[][];
  settings?: {
    ballSpeed?: number;
    paddleWidth?: number;
    lives?: number;
  };
}

// import { BlockType, LevelScheme } from './interface';

// import level1 from './level1';
// import level2 from './level2';
// import level3 from './level3';

// export const levels: LevelScheme[] = [level1, level2, level3];
