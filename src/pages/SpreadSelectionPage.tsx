import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import { spreadConfigs } from '../data/spreads';
import { SpreadType } from '../types';
import Button from '../components/Button';

export default function SpreadSelectionPage() {
  const navigate = useNavigate();
  const { setSpreadType, currentSpreadType } = useTarotStore();
  const [selected, setSelected] = useState<SpreadType | null>(currentSpreadType);

  const handleSelect = (type: SpreadType) => {
    setSelected(type);
  };

  const handleNext = () => {
    if (selected) {
      setSpreadType(selected);
      navigate('/drawing');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-mystic p-4 py-12">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-4 text-tarot-gold text-center mb-12">
          选择牌阵
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {spreadConfigs.map((spread, index) => (
            <motion.div
              key={spread.type}
              className={`bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 p-6 cursor-pointer transition-all ${
                selected === spread.type
                  ? 'border-tarot-gold shadow-mystic-glow'
                  : 'border-tarot-purple/50 hover:border-tarot-gold/50'
              }`}
              onClick={() => handleSelect(spread.type)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">🔮</div>
                <h3 className="text-2xl font-bold text-tarot-gold mb-2">
                  {spread.name}
                </h3>
                <p className="text-white/60 text-sm mb-4">{spread.description}</p>
                <div className="flex justify-center gap-2">
                  {Array.from({ length: spread.cardCount }).map((_, i) => (
                    <div
                      key={i}
                      className="w-8 h-12 bg-tarot-purple/30 border border-tarot-gold/50 rounded"
                    />
                  ))}
                </div>
              </div>
              {selected === spread.type && (
                <motion.div
                  className="text-center text-tarot-gold font-semibold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  已选择
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Button onClick={handleNext} disabled={!selected}>
            进入抽牌
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
