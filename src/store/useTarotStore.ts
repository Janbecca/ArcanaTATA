import { create } from 'zustand';
import { ReadingRecord, SpreadType, DrawnCard, AIReadingResponse } from '../types';

interface TarotState {
  // 当前占卜流程状态
  currentQuestion: string;
  currentSpreadType: SpreadType | null;
  currentCards: DrawnCard[];
  currentReading: AIReadingResponse | null;
  
  // 历史记录
  history: ReadingRecord[];
  
  // Actions
  setQuestion: (question: string) => void;
  setSpreadType: (type: SpreadType) => void;
  setCards: (cards: DrawnCard[]) => void;
  setReading: (reading: AIReadingResponse) => void;
  saveToHistory: () => void;
  clearCurrent: () => void;
  getHistoryRecord: (id: string) => ReadingRecord | undefined;
}

export const useTarotStore = create<TarotState>((set, get) => ({
  currentQuestion: '',
  currentSpreadType: null,
  currentCards: [],
  currentReading: null,
  history: [],

  setQuestion: (question) => set({ currentQuestion: question }),
  
  setSpreadType: (type) => set({ currentSpreadType: type }),
  
  setCards: (cards) => set({ currentCards: cards }),
  
  setReading: (reading) => set({ currentReading: reading }),
  
  saveToHistory: () => {
    const { currentQuestion, currentSpreadType, currentCards, currentReading } = get();
    if (!currentSpreadType || currentCards.length === 0) return;
    
    const record: ReadingRecord = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      question: currentQuestion,
      spreadType: currentSpreadType,
      cards: currentCards,
      reading: currentReading || undefined,
    };
    
    set((state) => ({
      history: [record, ...state.history],
    }));
    
    // 保存到 localStorage
    const history = get().history;
    localStorage.setItem('tarot-history', JSON.stringify(history));
  },
  
  clearCurrent: () => set({
    currentQuestion: '',
    currentSpreadType: null,
    currentCards: [],
    currentReading: null,
  }),
  
  getHistoryRecord: (id) => {
    return get().history.find((record) => record.id === id);
  },
}));

// 从 localStorage 加载历史记录
if (typeof window !== 'undefined') {
  try {
    const saved = localStorage.getItem('tarot-history');
    if (saved) {
      const history = JSON.parse(saved);
      useTarotStore.setState({ history });
    }
  } catch (e) {
    console.error('Failed to load history from localStorage', e);
  }
}
