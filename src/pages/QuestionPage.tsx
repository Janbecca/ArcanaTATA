import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTarotStore } from '../store/useTarotStore';
import Button from '../components/Button';

const exampleQuestions = [
  '我们关系的走向是什么？',
  '我适不适合换工作？',
  '我现在需要注意什么？',
  '这个决定对我未来的影响如何？',
  '我应该如何改善当前的状态？',
];

export default function QuestionPage() {
  const navigate = useNavigate();
  const { setQuestion, currentQuestion } = useTarotStore();
  const [question, setQuestionLocal] = useState(currentQuestion);

  const handleNext = () => {
    if (question.trim()) {
      setQuestion(question.trim());
      navigate('/spread');
    }
  };

  const handleExampleClick = (example: string) => {
    setQuestionLocal(example);
  };

  return (
    <div className="min-h-screen bg-gradient-mystic p-4 flex items-center justify-center">
      <motion.div
        className="max-w-2xl w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-tarot-dark/80 backdrop-blur-sm rounded-2xl border-2 border-tarot-gold shadow-mystic p-8">
          <h2 className="text-3xl font-bold mb-2 text-tarot-gold text-center">
            你想问什么？
          </h2>
          <p className="text-white/70 text-center mb-6">
            可以是感情、工作、状态……
          </p>

          <textarea
            value={question}
            onChange={(e) => setQuestionLocal(e.target.value)}
            placeholder="例：我们关系的走向是什么？我适不适合换工作？我现在需要注意什么？"
            className="w-full h-32 bg-tarot-dark border-2 border-tarot-purple rounded-lg p-4 text-white placeholder-white/50 focus:outline-none focus:border-tarot-gold transition-colors resize-none"
          />

          <div className="mt-6">
            <p className="text-white/60 text-sm mb-3">快速示例：</p>
            <div className="flex flex-wrap gap-2">
              {exampleQuestions.map((example, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleExampleClick(example)}
                  className="px-4 py-2 bg-tarot-purple/30 border border-tarot-gold/50 rounded-lg text-sm text-white/80 hover:bg-tarot-purple/50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {example}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button onClick={handleNext} disabled={!question.trim()}>
              下一步：选择牌阵
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
