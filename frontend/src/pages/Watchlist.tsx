import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchWatchlist } from '../api';
import type { StockQuote } from '../types';
import { changeClass, changeSign, formatNumber, formatAmount } from '../utils';
import { useWatchlist } from '../context/WatchlistContext';

export default function Watchlist() {
  const { codes, remove } = useWatchlist();
  const [list, setList] = useState<StockQuote[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!codes.length) {
      setList([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      setList(await fetchWatchlist(codes));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [codes.join(',')]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">我的自选股</h2>
          <p className="text-sm text-gray-500">共 {codes.length} 只股票 · 每 30 秒自动刷新 · 数据存储于本地浏览器</p>
        </div>
        <Link
          to="/stocks"
          className="text-sm px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          ＋ 添加股票
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {codes.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            <div className="text-5xl mb-3">📋</div>
            <p className="text-base">还没有自选股，去 <Link to="/stocks" className="text-blue-600 hover:underline">股票列表</Link> 添加吧</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <tr>
                <th className="px-3 py-3 text-left font-medium">股票</th>
                <th className="px-3 py-3 text-right font-medium">现价</th>
                <th className="px-3 py-3 text-right font-medium">涨跌幅</th>
                <th className="px-3 py-3 text-right font-medium">涨跌额</th>
                <th className="px-3 py-3 text-right font-medium">成交额</th>
                <th className="px-3 py-3 text-right font-medium">换手率</th>
                <th className="px-3 py-3 text-right font-medium">振幅</th>
                <th className="px-3 py-3 text-center font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {loading && !list.length ? (
                <tr><td colSpan={8} className="py-10 text-center text-gray-400">加载中…</td></tr>
              ) : (
                list.map((s) => (
                  <tr key={s.code} className="border-b border-gray-50 hover:bg-blue-50/30">
                    <td className="px-3 py-3 text-left">
                      <Link to={`/stock/${s.code}`} className="text-blue-700 hover:underline font-medium">
                        {s.name}
                      </Link>
                      <div className="text-xs text-gray-400">{s.code} · {s.industry}</div>
                    </td>
                    <td className={`px-3 py-3 text-right font-semibold ${changeClass(s.changePct)}`}>
                      {formatNumber(s.price)}
                    </td>
                    <td className={`px-3 py-3 text-right font-semibold ${changeClass(s.changePct)}`}>
                      {changeSign(s.changePct)}{formatNumber(s.changePct, 2)}%
                    </td>
                    <td className={`px-3 py-3 text-right ${changeClass(s.changePct)}`}>
                      {changeSign(s.changePct)}{formatNumber(s.changeValue)}
                    </td>
                    <td className="px-3 py-3 text-right">{formatAmount(s.amount)}</td>
                    <td className="px-3 py-3 text-right">{formatNumber(s.turnover, 2)}%</td>
                    <td className="px-3 py-3 text-right">{formatNumber(s.amplitude, 2)}%</td>
                    <td className="px-3 py-3 text-center">
                      <button
                        onClick={() => remove(s.code)}
                        className="text-xs px-2 py-1 text-red-600 border border-red-200 rounded hover:bg-red-50"
                      >
                        移除
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
