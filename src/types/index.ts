// 塔罗牌类型
export interface TarotCard {
  id: string;
  nameEN: string;
  nameCN: string;
  arcanaType: 'major' | 'minor';
  defaultMeaningUpright: string;
  defaultMeaningReversed: string;
  imageUrl: string;
}

// 抽到的牌（包含正逆位和位置信息）
export interface DrawnCard {
  card: TarotCard;
  upright: boolean; // true为正位，false为逆位
  position?: string; // 阵位名称，如 "past", "present", "future"
}

// 牌阵类型
export type SpreadType = 'single' | 'three' | 'five';

// 牌阵配置
export interface SpreadConfig {
  type: SpreadType;
  name: string;
  cardCount: number;
  description: string;
  positions: string[]; // 位置名称数组
}

// AI解牌响应
export interface AIReadingResponse {
  summary: string;
  cards: CardReading[];
  overallAdvice: string;
}

export interface CardReading {
  name: string;
  position: string;
  upright: boolean;
  meaning: string;
  analysis: string;
  advice: string;
}

// 占卜记录
export interface ReadingRecord {
  id: string;
  timestamp: number;
  question: string;
  spreadType: SpreadType;
  cards: DrawnCard[];
  reading?: AIReadingResponse;
}
