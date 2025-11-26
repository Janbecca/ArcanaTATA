import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import { spreadConfigs } from '../data/spreads';
import { drawCards } from '../utils/tarotUtils';
import { DrawnCard } from '../types';
import TarotCard from '../components/TarotCard';
import Button from '../components/Button';

type Stage = 'shuffle' | 'spread' | 'drawing' | 'complete';

export default function DrawingRoomPage() {
  const navigate = useNavigate();
  const { currentSpreadType, setCards } = useTarotStore();
  const [stage, setStage] = useState<Stage>('shuffle');
  const [shuffledCards, setShuffledCards] = useState<DrawnCard[]>([]);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);

  const spreadConfig = spreadConfigs.find((s) => s.type === currentSpreadType);
  const cardCount = spreadConfig?.cardCount || 1;

  // 初始化：生成洗牌后的牌堆
  useEffect(() => {
    if (stage === 'shuffle') {
      const cards = drawCards(22); // 使用22张大阿尔卡纳
      setShuffledCards(cards);
    }
  }, [stage]);

  // 洗牌动画
  const handleShuffle = () => {
    setStage('shuffle');
    setTimeout(() => {
      setStage('spread');
    }, 3000);
  };

  // 跳过洗牌
  const handleSkipShuffle = () => {
    setStage('spread');
  };

  // 抽牌
  const handleDrawCard = (index: number) => {
    if (drawnCards.length >= cardCount || selectedCardIndex !== null) return;
    
    setSelectedCardIndex(index);
    const card = shuffledCards[index];
    
    // 翻转动画后，将牌添加到已抽牌列表
    setTimeout(() => {
      const newDrawnCard: DrawnCard = {
        ...card,
        position: spreadConfig?.positions[drawnCards.length],
      };
      setDrawnCards([...drawnCards, newDrawnCard]);
      setSelectedCardIndex(null);
      
      // 如果抽够了，进入完成状态
      if (drawnCards.length + 1 >= cardCount) {
        setTimeout(() => {
          setStage('complete');
        }, 1000);
      }
    }, 600);
  };

  // 完成抽牌，保存并跳转
  const handleComplete = () => {
    setCards(drawnCards);
    navigate('/spread-display');
  };

  return (
    <div className="min-h-screen bg-gradient-mystic p-4">
      <div className="max-w-7xl mx-auto">
        {/* 洗牌阶段 */}
        {stage === 'shuffle' && (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[80vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-3xl font-bold text-tarot-gold mb-8 text-center">
              请专注在你的问题上，开始洗牌
            </h2>
            
            <div className="relative w-64 h-96 mb-8">
              {shuffledCards.length > 0 ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    initial={{ x: 0, y: 0, rotate: 0 }}
                    animate={{
                      x: Math.sin(i) * 10,
                      y: Math.cos(i) * 10,
                      rotate: (i - 2) * 2,
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      delay: i * 0.1,
                    }}
                  >
                    <TarotCard
                      card={shuffledCards[0]}
                      isBack={true}
                      className="w-full h-full"
                    />
                  </motion.div>
                ))
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-tarot-purple via-tarot-blue to-tarot-dark rounded-lg border-2 border-tarot-gold shadow-mystic flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🔮</div>
                    <div className="text-tarot-gold text-sm font-semibold">塔罗牌</div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <Button onClick={handleShuffle}>开始洗牌</Button>
              <Button onClick={handleSkipShuffle} variant="secondary">
                跳过动画
              </Button>
            </div>
          </motion.div>
        )}

        {/* 摊牌阶段 */}
        {stage === 'spread' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[80vh] flex flex-col"
          >
            <h2 className="text-3xl font-bold text-tarot-gold mb-8 text-center">
              请选择 {cardCount} 张牌
            </h2>

            <div className="flex-1 overflow-x-auto pb-4">
              <div className="flex gap-4 justify-center min-w-max px-4">
                {shuffledCards.slice(0, 22).map((card, index) => {
                  const isDrawn = drawnCards.some((dc) => {
                    const originalIndex = shuffledCards.findIndex(
                      (sc) => sc.card.id === dc.card.id
                    );
                    return originalIndex === index;
                  });
                  const isSelected = selectedCardIndex === index;

                  return (
                    <motion.div
                      key={index}
                      className="flex-shrink-0"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <motion.div
                        animate={{
                          y: isDrawn ? -1000 : isSelected ? -20 : [0, -10, 0],
                          scale: isDrawn ? 0 : isSelected ? 1.1 : 1,
                          opacity: isDrawn ? 0 : 1,
                        }}
                        transition={{
                          y: { duration: isDrawn ? 0.8 : 0.3 },
                          scale: { duration: 0.3 },
                        }}
                      >
                        <TarotCard
                          card={card}
                          isBack={!isSelected && !isDrawn}
                          isFlipped={isSelected || isDrawn}
                          onClick={() => !isDrawn && handleDrawCard(index)}
                          className="w-24 h-36 md:w-32 md:h-48"
                        />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-white/70 mb-4">
                已选择 {drawnCards.length} / {cardCount} 张
              </p>
            </div>
          </motion.div>
        )}

        {/* 完成阶段 */}
        {stage === 'complete' && (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[80vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="text-6xl mb-8"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              ✨
            </motion.div>
            <h2 className="text-3xl font-bold text-tarot-gold mb-8">
              抽牌完成
            </h2>
            <Button onClick={handleComplete}>查看牌阵</Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
