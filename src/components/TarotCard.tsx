import { motion } from 'framer-motion';
import { DrawnCard } from '../types';

interface TarotCardProps {
  card: DrawnCard;
  isFlipped?: boolean;
  isBack?: boolean;
  onClick?: () => void;
  className?: string;
  showPosition?: boolean;
}

export default function TarotCard({
  card,
  isFlipped = false,
  isBack = false,
  onClick,
  className = '',
  showPosition = false,
}: TarotCardProps) {
  // 如果 card 或 card.card 不存在，只显示牌背
  if (!card?.card) {
    return (
      <div className={`relative ${className}`}>
        <div className="w-full h-full bg-gradient-to-br from-tarot-purple via-tarot-blue to-tarot-dark rounded-lg border-2 border-tarot-gold shadow-mystic p-4 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🔮</div>
            <div className="text-tarot-gold text-sm font-semibold">塔罗牌</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={`relative cursor-pointer ${className}`}
      onClick={onClick}
      whileHover={onClick ? { scale: 1.05, y: -5 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isBack || !isFlipped ? 0 : 180,
        }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        {/* 牌背 */}
        <motion.div
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="w-full h-full bg-gradient-to-br from-tarot-purple via-tarot-blue to-tarot-dark rounded-lg border-2 border-tarot-gold shadow-mystic p-4 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🔮</div>
              <div className="text-tarot-gold text-sm font-semibold">塔罗牌</div>
            </div>
          </div>
        </motion.div>

        {/* 牌面 */}
        <motion.div
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="w-full h-full bg-gradient-to-br from-tarot-dark via-tarot-purple to-tarot-blue rounded-lg border-2 border-tarot-gold shadow-mystic p-4 flex flex-col items-center justify-center">
            <div className="text-6xl mb-2">🃏</div>
            <div className="text-tarot-gold text-lg font-bold text-center mb-1">
              {card.card.nameCN}
            </div>
            <div className="text-white/70 text-xs text-center">
              {card.card.nameEN}
            </div>
            {!card.upright && (
              <div className="mt-2 text-red-400 text-xs font-semibold">逆位</div>
            )}
            {card.upright && (
              <div className="mt-2 text-green-400 text-xs font-semibold">正位</div>
            )}
            {showPosition && card.position && (
              <div className="mt-2 text-tarot-gold text-xs font-semibold border-t border-tarot-gold/30 pt-2 w-full text-center">
                {card.position}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
