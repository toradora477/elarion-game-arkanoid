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
