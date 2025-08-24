import { BlockType, LevelScheme } from '..';

const level: LevelScheme = {
  id: 1,
  name: 'Простой старт',
  layout: [
    [BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal],
    [BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal],
  ],
  settings: {
    ballSpeed: 5,
    lives: 3,
  },
};

export default level;
