import { BlockType, LevelScheme } from '../..';

const level: LevelScheme = {
  id: 3,
  name: 'Пирамида',
  layout: [
    Array(15).fill(BlockType.Normal),
    [...Array(2).fill(BlockType.Empty), ...Array(11).fill(BlockType.Normal), ...Array(2).fill(BlockType.Empty)],
    [...Array(5).fill(BlockType.Empty), BlockType.Strong, ...Array(3).fill(BlockType.Normal), BlockType.Strong, ...Array(5).fill(BlockType.Empty)],
    [...Array(7).fill(BlockType.Empty), BlockType.Strong, ...Array(7).fill(BlockType.Empty)],
  ],
};

export default level;
