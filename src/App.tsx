import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import QuestionPage from './pages/QuestionPage';
import SpreadSelectionPage from './pages/SpreadSelectionPage';
import DrawingRoomPage from './pages/DrawingRoomPage';
import SpreadDisplayPage from './pages/SpreadDisplayPage';
import ReadingPage from './pages/ReadingPage';
import HistoryPage from './pages/HistoryPage';
import HistoryDetailPage from './pages/HistoryDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/question" element={<QuestionPage />} />
        <Route path="/spread" element={<SpreadSelectionPage />} />
        <Route path="/drawing" element={<DrawingRoomPage />} />
        <Route path="/spread-display" element={<SpreadDisplayPage />} />
        <Route path="/reading" element={<ReadingPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/history/:id" element={<HistoryDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
