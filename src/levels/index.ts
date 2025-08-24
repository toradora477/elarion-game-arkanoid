import { BlockType, LevelScheme } from './interface';

import level1 from './level1';
import level2 from './level2';
import level3 from './level3';

const levels: LevelScheme[] = [level1, level2, level3];

export { levels, BlockType };
export type { LevelScheme };
