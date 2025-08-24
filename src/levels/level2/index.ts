import { BlockType, LevelScheme } from '..';

const level: LevelScheme = {
  id: 2,
  name: 'Шахматка',
  layout: [
    [BlockType.Normal, BlockType.Empty, BlockType.Normal, BlockType.Empty, BlockType.Normal],
    [BlockType.Empty, BlockType.Normal, BlockType.Empty, BlockType.Normal, BlockType.Empty],
    [BlockType.Strong, BlockType.Strong, BlockType.Strong, BlockType.Strong, BlockType.Strong],
  ],
  settings: {
    ballSpeed: 6,
    paddleWidth: 100,
  },
};

export default level;
