import { LevelScheme } from './interface';

const validate = (levels: LevelScheme[]): void => {
  levels.forEach((level) => {
    if (level.layout.length === 0) {
      console.warn(`⚠️  Уровень "${level.name}" (id=${level.id}) имеет пустой layout!`);
      return;
    }

    const width = level.layout[0].length;

    if (width < 15) {
      console.warn(`⚠️  Уровень "${level.name}" (id=${level.id}) имеет только ${width} блоков по ширине. Рекомендуется >= 15.`);
    }
  });
};

export default validate;
