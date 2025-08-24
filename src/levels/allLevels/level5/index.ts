import { BlockType, LevelScheme } from '../..';

const level: LevelScheme = {
  id: 5,
  name: 'Крест',
  layout: Array.from({ length: 9 }, (_, y) => Array.from({ length: 15 }, (_, x) => (x === 7 || y === 4 ? BlockType.Strong : BlockType.Empty))),
};

export default level;
