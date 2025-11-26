import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import { spreadConfigs } from '../data/spreads';
import TarotCard from '../components/TarotCard';
import Button from '../components/Button';

export default function HistoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getHistoryRecord } = useTarotStore();

  if (!id) {
    navigate('/history');
    return null;
  }

  const record = getHistoryRecord(id);

  if (!record) {
    return (
      <div className="min-h-screen bg-gradient-mystic flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/70 mb-4">未找到该记录</p>
          <Button onClick={() => navigate('/history')}>返回历史记录</Button>
        </div>
      </div>
    );
  }

  const spreadConfig = spreadConfigs.find((s) => s.type === record.spreadType);

  return (
    <div className="min-h-screen bg-gradient-mystic p-4 py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-4xl font-bold text-tarot-gold">占卜详情</h2>
            <Button onClick={() => navigate('/history')} variant="secondary">
              返回
            </Button>
          </div>

          {/* 问题 */}
          <div className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-gold shadow-mystic p-6 mb-6">
            <h3 className="text-xl font-bold text-tarot-gold mb-2">问题</h3>
            <p className="text-white/80">{record.question}</p>
          </div>

          {/* 牌阵 */}
          {spreadConfig && (
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-tarot-gold mb-4">
                {spreadConfig.name}
              </h3>
              <div className="flex flex-wrap justify-center gap-8">
                {record.cards.map((card, index) => (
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
            </div>
          )}

          {/* 解牌报告 */}
          {record.reading && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-tarot-gold">解牌报告</h3>

              <div className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-gold shadow-mystic p-6">
                <h4 className="text-xl font-bold text-tarot-gold mb-4">概览总结</h4>
                <p className="text-white/80 leading-relaxed">{record.reading.summary}</p>
              </div>

              {record.reading.cards.map((cardReading, index) => (
                <motion.div
                  key={index}
                  className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-purple shadow-mystic p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold text-tarot-gold">
                      {cardReading.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-sm">{cardReading.position}</span>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          cardReading.upright
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {cardReading.upright ? '正位' : '逆位'}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-white/60 text-sm mb-1">基础含义</p>
                      <p className="text-white/80">{cardReading.meaning}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">关联解读</p>
                      <p className="text-white/80 leading-relaxed">{cardReading.analysis}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">行动建议</p>
                      <p className="text-white/80 leading-relaxed">{cardReading.advice}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-gold shadow-mystic p-6">
                <h4 className="text-xl font-bold text-tarot-gold mb-4">总体建议</h4>
                <p className="text-white/80 leading-relaxed">{record.reading.overallAdvice}</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
