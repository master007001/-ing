import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchIndices, fetchStockList } from '../api';
import type { IndexItem, StockQuote } from '../types';
import { changeClass, changeSign, formatNumber, formatAmount } from '../utils';

function IndexCard({ idx }: { idx: IndexItem }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 hover:shadow-md transition">
      <div className="text-sm text-gray-500 mb-1">{idx.name}</div>
      <div className={`text-2xl font-bold ${changeClass(idx.changePct)}`}>
        {formatNumber(idx.price, 2)}
      </div>
      <div className={`text-sm mt-1 ${changeClass(idx.changePct)}`}>
        {changeSign(idx.changePct)}{formatNumber(idx.changeValue, 2)} ({changeSign(idx.changePct)}{formatNumber(idx.changePct, 2)}%)
      </div>
      <div className="text-xs text-gray-400 mt-2">
        成交 {formatAmount(idx.amount)}
      </div>
    </div>
  );
}

function StockRow({ s }: { s: StockQuote }) {
  return (
    <Link
      to={`/stock/${s.code}`}
      className="flex items-center justify-between py-3 px-3 border-b border-gray-50 hover:bg-gray-50 transition"
    >
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900 truncate">{s.name}</div>
        <div className="text-xs text-gray-400">{s.code} · {s.industry}</div>
      </div>
      <div className="text-right">
        <div className={`text-base font-semibold ${changeClass(s.changePct)}`}>
          {formatNumber(s.price)}
        </div>
        <div className={`text-xs ${changeClass(s.changePct)}`}>
          {changeSign(s.changePct)}{formatNumber(s.changePct, 2)}%
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const [indices, setIndices] = useState<IndexItem[]>([]);
  const [topGainers, setTopGainers] = useState<StockQuote[]>([]);
  const [topLosers, setTopLosers] = useState<StockQuote[]>([]);
  const [topAmount, setTopAmount] = useState<StockQuote[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [idx, gain, lose, amount] = await Promise.all([
        fetchIndices(),
        fetchStockList({ sort: 'change', order: 'desc', limit: 12 }),
        fetchStockList({ sort: 'change', order: 'asc', limit: 12 }),
        fetchStockList({ sort: 'amount', order: 'desc', limit: 12 })
      ]);
      setIndices(idx);
      setTopGainers(gain);
      setTopLosers(lose);
      setTopAmount(amount);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-1">市场总览</h2>
        <p className="text-sm text-gray-500">
          数据每 30 秒自动刷新 · A股：盘前(09:15-09:25) / 盘中(09:30-11:30,13:00-15:00) / 盘后(15:00-15:30)
        </p>
      </div>

      {/* 指数 */}
      <section>
        <h3 className="text-base font-semibold text-gray-700 mb-3">主要指数</h3>
        {loading && !indices.length ? (
          <div className="text-gray-400 text-sm py-8 text-center">加载中…</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {indices.map((idx) => (
              <IndexCard key={idx.code} idx={idx} />
            ))}
          </div>
        )}
      </section>

      {/* 排行榜 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center justify-between">
            <span>🔥 涨幅榜</span>
            <Link to="/stocks" className="text-xs text-blue-600 hover:underline">全部</Link>
          </h3>
          <div>
            {topGainers.map((s) => (
              <StockRow key={s.code} s={s} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center justify-between">
            <span>❄️ 跌幅榜</span>
            <Link to="/stocks" className="text-xs text-blue-600 hover:underline">全部</Link>
          </h3>
          <div>
            {topLosers.map((s) => (
              <StockRow key={s.code} s={s} />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center justify-between">
            <span>💰 成交额榜</span>
            <Link to="/stocks" className="text-xs text-blue-600 hover:underline">全部</Link>
          </h3>
          <div>
            {topAmount.map((s) => (
              <StockRow key={s.code} s={s} />
            ))}
          </div>
        </div>
      </section>

      {/* 时段说明卡片 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-5 border border-amber-200">
          <div className="text-amber-800 font-semibold mb-2">🕘 盘前 · 09:15-09:25</div>
          <p className="text-sm text-amber-900 leading-relaxed">
            集合竞价阶段，撮合当日开盘参考价，可观察主力资金意图与委托买卖力度。
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-5 border border-blue-200">
          <div className="text-blue-800 font-semibold mb-2">⏰ 盘中 · 09:30-11:30 / 13:00-15:00</div>
          <p className="text-sm text-blue-900 leading-relaxed">
            连续竞价阶段，实时行情、五档盘口、资金流入流出、分时走势等动态监测。
          </p>
        </div>
        <div className="bg-gradient-to-br from-violet-50 to-violet-100 rounded-lg p-5 border border-violet-200">
          <div className="text-violet-800 font-semibold mb-2">🕒 盘后 · 15:00-15:30</div>
          <p className="text-sm text-violet-900 leading-relaxed">
            复盘阶段，包含当日总结、大宗交易、龙虎榜席位数据，辅助次日交易决策。
          </p>
        </div>
      </section>
    </div>
  );
}
