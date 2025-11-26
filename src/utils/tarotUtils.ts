import { TarotCard, DrawnCard } from '../types';
import { allTarotCards } from '../data/tarotCards';

/**
 * 洗牌算法：Fisher-Yates 洗牌
 */
export function shuffleCards<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * 从牌堆中随机抽取指定数量的牌（不重复）
 * 每张牌随机决定正逆位（50%概率）
 */
export function drawCards(count: number): DrawnCard[] {
  const shuffled = shuffleCards(allTarotCards);
  const drawn: DrawnCard[] = [];
  
  for (let i = 0; i < count && i < shuffled.length; i++) {
    drawn.push({
      card: shuffled[i],
      upright: Math.random() > 0.5, // 50%概率正位
    });
  }
  
  return drawn;
}

/**
 * 生成唯一ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
