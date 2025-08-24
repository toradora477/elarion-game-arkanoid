import { BlockType, LevelScheme } from '../..';

const level: LevelScheme = {
  id: 4,
  name: 'Коридоры',
  layout: [
    Array(15).fill(BlockType.Strong),
    [BlockType.Strong, ...Array(13).fill(BlockType.Empty), BlockType.Strong],
    [BlockType.Strong, ...Array(13).fill(BlockType.Normal), BlockType.Strong],
    [BlockType.Strong, ...Array(13).fill(BlockType.Empty), BlockType.Strong],
    Array(15).fill(BlockType.Strong),
  ],
};

export default level;
