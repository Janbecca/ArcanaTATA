import { AIReadingResponse, SpreadType, DrawnCard } from '../types';

/**
 * Mock AI 解牌接口
 * 模拟API调用延迟，返回结构化的解牌报告
 */
export async function getAIReading(
  question: string,
  spreadType: SpreadType,
  cards: DrawnCard[]
): Promise<AIReadingResponse> {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 根据牌阵类型生成不同的解读
  const readings = cards.map((drawnCard, index) => {
    const position = drawnCard.position || cards[index]?.position || '未知';
    const meaning = drawnCard.upright
      ? drawnCard.card.defaultMeaningUpright
      : drawnCard.card.defaultMeaningReversed;
    
    return {
      name: drawnCard.card.nameCN,
      position,
      upright: drawnCard.upright,
      meaning,
      analysis: generateAnalysis(drawnCard, question, position),
      advice: generateAdvice(drawnCard, position),
    };
  });

  return {
    summary: generateSummary(cards, question, spreadType),
    cards: readings,
    overallAdvice: generateOverallAdvice(cards, question),
  };
}

function generateAnalysis(
  drawnCard: DrawnCard,
  question: string,
  position: string
): string {
  const cardName = drawnCard.card.nameCN;
  const status = drawnCard.upright ? '正位' : '逆位';
  
  return `在${position}的位置上，${cardName}以${status}出现，这暗示着${drawnCard.upright ? drawnCard.card.defaultMeaningUpright : drawnCard.card.defaultMeaningReversed}。结合你提出的问题"${question}"，这张牌提醒你关注当前的能量流动和内在指引。`;
}

function generateAdvice(drawnCard: DrawnCard, position: string): string {
  const cardName = drawnCard.card.nameCN;
  
  if (drawnCard.upright) {
    return `保持开放的心态，接纳${cardName}所传递的正面能量。在${position}这个维度上，相信你的直觉和内在智慧。`;
  } else {
    return `${cardName}的逆位提醒你注意可能存在的阻碍。在${position}这个维度上，需要审视自己的行为模式，寻找突破的机会。`;
  }
}

function generateSummary(
  cards: DrawnCard[],
  question: string,
  spreadType: SpreadType
): string {
  const cardNames = cards.map((c) => c.card.nameCN).join('、');
  const uprightCount = cards.filter((c) => c.upright).length;
  const reversedCount = cards.length - uprightCount;
  
  return `针对你的问题"${question}"，本次占卜抽到了${cardNames}。整体来看，${uprightCount}张正位牌和${reversedCount}张逆位牌的组合，揭示了一个复杂而多面的图景。牌阵中的能量流动暗示着需要平衡与整合，既要关注积极的发展趋势，也要正视潜在的挑战。`;
}

function generateOverallAdvice(cards: DrawnCard[], question: string): string {
  const hasReversed = cards.some((c) => !c.upright);
  
  if (hasReversed) {
    return `虽然牌阵中出现了逆位牌，但这并不意味着消极的结果。相反，它们提醒你注意可能被忽视的方面。保持耐心和觉知，相信自己的内在力量，你能够找到解决问题的方法。记住，塔罗牌是工具，真正的答案在你心中。`;
  } else {
    return `牌阵中所有牌都是正位，这是一个非常积极的信号。能量流动顺畅，预示着良好的发展趋势。继续保持开放和积极的心态，相信自己的直觉，按照内心的指引前行。记住，你拥有创造美好未来的力量。`;
  }
}
