import { BlockType, LevelScheme } from './interface';
import * as allLevels from './allLevels';
import validate from './validator';

const levels: LevelScheme[] = Object.values(allLevels);

validate(levels);

export { levels, BlockType };
export type { LevelScheme };
