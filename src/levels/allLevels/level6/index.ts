import { BlockType, LevelScheme } from '../..';

const level: LevelScheme = {
  id: 6,
  name: 'Ступеньки',
  layout: Array.from({ length: 7 }, (_, y) => [...Array(y * 2).fill(BlockType.Empty), ...Array(15 - y * 2).fill(BlockType.Normal)].slice(0, 15)),
};

export default level;
