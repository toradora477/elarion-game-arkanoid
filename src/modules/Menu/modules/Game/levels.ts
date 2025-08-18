// export type LevelScheme = number[][];

// export const levels: LevelScheme[] = [
//   // Уровень 1
//   [
//     [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
//     [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
//   ],

//   // Уровень 2
//   [
//     [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
//     [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
//     [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
//   ],

//   // Уровень 3
//   [
//     [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
//     [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
//     [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
//     [0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
//   ],
// ];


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

export const levels: LevelScheme[] = [
  {
    id: 1,
    name: "Простой старт",
    layout: [
      [BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal],
      [BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal],
    ],
    settings: {
      ballSpeed: 5,
      lives: 3,
    },
  },

  {
    id: 2,
    name: "Шахматка",
    layout: [
      [BlockType.Normal, BlockType.Empty, BlockType.Normal, BlockType.Empty, BlockType.Normal],
      [BlockType.Empty, BlockType.Normal, BlockType.Empty, BlockType.Normal, BlockType.Empty],
      [BlockType.Strong, BlockType.Strong, BlockType.Strong, BlockType.Strong, BlockType.Strong],
    ],
    settings: {
      ballSpeed: 6,
      paddleWidth: 100,
    },
  },

  {
    id: 3,
    name: "Пирамида",
    layout: [
      [BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal],
      [BlockType.Empty, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Empty],
      [BlockType.Empty, BlockType.Empty, BlockType.Strong, BlockType.Empty, BlockType.Empty],
    ],
    settings: {
      ballSpeed: 7,
    },
  },
];
