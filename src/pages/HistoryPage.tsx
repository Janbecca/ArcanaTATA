import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import Button from '../components/Button';

export default function HistoryPage() {
  const navigate = useNavigate();
  const { history } = useTarotStore();

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-mystic p-4 py-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-4xl font-bold text-tarot-gold">历史记录</h2>
            <Button onClick={() => navigate('/')} variant="secondary">
              返回首页
            </Button>
          </div>

          {history.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white/70 text-lg mb-4">暂无历史记录</p>
              <Button onClick={() => navigate('/')}>开始占卜</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((record) => (
                <motion.div
                  key={record.id}
                  className="bg-tarot-dark/80 backdrop-blur-sm rounded-xl border-2 border-tarot-purple shadow-mystic p-6 cursor-pointer hover:border-tarot-gold transition-colors"
                  onClick={() => navigate(`/history/${record.id}`)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-white/60 text-sm mb-2">
                        {formatDate(record.timestamp)}
                      </p>
                      <p className="text-white font-semibold mb-2">{record.question}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-tarot-gold text-sm">
                          {record.spreadType === 'single'
                            ? '单张牌阵'
                            : record.spreadType === 'three'
                            ? '三张牌阵'
                            : '五张牌阵'}
                        </span>
                        <span className="text-white/40">·</span>
                        <span className="text-white/60 text-sm">
                          {record.cards.length} 张牌
                        </span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        {record.cards.slice(0, 5).map((card, index) => (
                          <div
                            key={index}
                            className="w-8 h-12 bg-tarot-purple/30 border border-tarot-gold/50 rounded flex items-center justify-center text-xs"
                          >
                            {card.card.nameCN.charAt(0)}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="text-tarot-gold">→</div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
