import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import { spreadConfigs } from '../data/spreads';
import TarotCard from '../components/TarotCard';
import Button from '../components/Button';

export default function SpreadDisplayPage() {
  const navigate = useNavigate();
  const { currentCards, currentSpreadType, setReading } = useTarotStore();
  const spreadConfig = spreadConfigs.find((s) => s.type === currentSpreadType);

  const handleGenerateReading = async () => {
    // 跳转到解牌页，解牌页会调用API
    navigate('/reading');
  };

  if (!currentCards.length || !spreadConfig) {
    return (
      <div className="min-h-screen bg-gradient-mystic flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/70 mb-4">没有找到牌阵信息</p>
          <Button onClick={() => navigate('/')}>返回首页</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mystic p-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-tarot-gold text-center mb-12">
            {spreadConfig.name}
          </h2>

          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {currentCards.map((card, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="mb-2 text-tarot-gold text-sm font-semibold">
                  {spreadConfig.positions[index] || `位置 ${index + 1}`}
                </div>
                <TarotCard
                  card={card}
                  isFlipped={true}
                  showPosition={true}
                  className="w-48 h-72"
                />
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={handleGenerateReading}>生成解牌</Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
