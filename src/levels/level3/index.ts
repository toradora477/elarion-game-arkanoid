import { BlockType, LevelScheme } from '..';

const level: LevelScheme = {
  id: 3,
  name: 'Пирамида',
  layout: [
    [BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Normal],
    [BlockType.Empty, BlockType.Normal, BlockType.Normal, BlockType.Normal, BlockType.Empty],
    [BlockType.Empty, BlockType.Empty, BlockType.Strong, BlockType.Empty, BlockType.Empty],
  ],
  settings: {
    ballSpeed: 7,
  },
};

export default level;
