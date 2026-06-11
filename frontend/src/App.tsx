import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import StockList from './pages/StockList';
import StockDetail from './pages/StockDetail';
import Watchlist from './pages/Watchlist';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pb-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stocks" element={<StockList />} />
          <Route path="/stock/:code" element={<StockDetail />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-gray-400 py-6">
            ⚠️ 本站数据为模拟数据（Demo），仅供学习参考，不作为投资建议
      </footer>
    </div>
  );
}
