import { BlockType, LevelScheme } from '../..';

const level: LevelScheme = {
  id: 1,
  name: 'Простой старт',
  layout: [Array(15).fill(BlockType.Normal), Array(15).fill(BlockType.Normal)],
};

export default level;
