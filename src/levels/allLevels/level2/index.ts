import { BlockType, LevelScheme } from '../..';

const level: LevelScheme = {
  id: 2,
  name: 'Шахматка',
  layout: [
    Array.from({ length: 15 }, (_, i) => (i % 2 === 0 ? BlockType.Normal : BlockType.Empty)),
    Array.from({ length: 15 }, (_, i) => (i % 2 === 0 ? BlockType.Empty : BlockType.Normal)),
    Array(15).fill(BlockType.Strong),
  ],
};

export default level;
