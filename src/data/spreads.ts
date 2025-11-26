import { SpreadConfig } from '../types';

export const spreadConfigs: SpreadConfig[] = [
  {
    type: 'single',
    name: '单张牌阵',
    cardCount: 1,
    description: '简单直接，适合快速获得心灵指引',
    positions: ['指引'],
  },
  {
    type: 'three',
    name: '三张牌阵',
    cardCount: 3,
    description: '过去、现在、未来，看清时间线的全貌',
    positions: ['过去', '现在', '未来'],
  },
  {
    type: 'five',
    name: '五张牌阵',
    cardCount: 5,
    description: '综合运势，全面解读你的问题',
    positions: ['现状', '阻碍', '建议', '未来', '结果'],
  },
];
