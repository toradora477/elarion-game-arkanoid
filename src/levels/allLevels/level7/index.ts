import { BlockType, LevelScheme } from '../..';

const randomRow = () =>
  Array.from({ length: 15 }, () => (Math.random() > 0.7 ? BlockType.Strong : Math.random() > 0.4 ? BlockType.Normal : BlockType.Empty));

const level: LevelScheme = {
  id: 7,
  name: 'Рандом',
  layout: [randomRow(), randomRow(), randomRow(), randomRow(), randomRow()],
};

export default level;
