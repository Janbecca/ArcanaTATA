import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import { getAIReading } from '../api/mockApi';
import { AIReadingResponse } from '../types';
import Button from '../components/Button';

export default function ReadingPage() {
  const navigate = useNavigate();
  const { currentQuestion, currentSpreadType, currentCards, setReading, saveToHistory } = useTarotStore();
  const [reading, setReadingLocal] = useState<AIReadingResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentQuestion || !currentSpreadType || !currentCards.length) {
      navigate('/');
      return;
    }

    // 调用AI解牌API
    getAIReading(currentQuestion, currentSpreadType, currentCards)
      .then((result) => {
        setReadingLocal(result);
        setReading(result);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to get reading:', error);
        setLoading(false);
      });
  }, []);

  const handleSave = () => {
    saveToHistory();
    navigate('/history');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-mystic flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="text-6xl mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            🌙
          </motion.div>
          <p className="text-tarot-gold text-xl">正在生成解牌报告...</p>
        </motion.div>
      </div>
    );
  }

  if (!reading) {
    return (
      <div className="min-h-screen bg-gradient-mystic flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/70 mb-4">解牌失败，请重试</p>
          <Button onClick={() => navigate('/')}>返回首页</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mystic p-4 py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-tarot-gold text-center mb-8">
            AI 解牌报告
          </h2>

          {/* 概览总结 */}
          <div className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-gold shadow-mystic p-6 mb-8">
            <h3 className="text-2xl font-bold text-tarot-gold mb-4">概览总结</h3>
            <p className="text-white/80 leading-relaxed">{reading.summary}</p>
          </div>

          {/* 分牌解读 */}
          <div className="space-y-6 mb-8">
            <h3 className="text-2xl font-bold text-tarot-gold mb-4">分牌解读</h3>
            {reading.cards.map((cardReading, index) => (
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
          </div>

          {/* 总体建议 */}
          <div className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-gold shadow-mystic p-6 mb-8">
            <h3 className="text-2xl font-bold text-tarot-gold mb-4">总体建议</h3>
            <p className="text-white/80 leading-relaxed">{reading.overallAdvice}</p>
          </div>

          {/* 操作按钮 */}
          <div className="flex justify-center gap-4">
            <Button onClick={handleSave}>保存到历史记录</Button>
            <Button onClick={() => navigate('/')} variant="secondary">
              返回首页
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
