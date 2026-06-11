import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchStockList } from '../api';
import type { StockQuote } from '../types';
import { changeClass, changeSign, formatNumber, formatAmount, formatVolume } from '../utils';
import { useWatchlist } from '../context/WatchlistContext';

type SortKey = 'change' | 'amount' | 'volume' | 'turnover' | 'amplitude';
type Order = 'asc' | 'desc';

export default function StockList() {
  const [list, setList] = useState<StockQuote[]>([]);
  const [keyword, setKeyword] = useState('');
  const [sort, setSort] = useState<SortKey>('change');
  const [order, setOrder] = useState<Order>('desc');
  const [loading, setLoading] = useState(true);
  const { has, toggle } = useWatchlist();

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchStockList({ sort, order, keyword, limit: 200 });
      setList(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort, order, keyword]);

  const headers = [
    { key: 'name', label: '股票' },
    { key: 'price', label: '现价' },
    { key: 'change', label: '涨跌幅' },
    { key: 'changeValue', label: '涨跌额' },
    { key: 'open', label: '今开' },
    { key: 'high', label: '最高' },
    { key: 'low', label: '最低' },
    { key: 'amount', label: '成交额' },
    { key: 'volume', label: '成交量' },
    { key: 'turnover', label: '换手率' },
    { key: 'amplitude', label: '振幅' },
    { key: 'pe', label: 'PE' },
    { key: 'action', label: '自选' }
  ];

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: 'change', label: '涨跌幅' },
    { key: 'amount', label: '成交额' },
    { key: 'volume', label: '成交量' },
    { key: 'turnover', label: '换手率' },
    { key: 'amplitude', label: '振幅' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800">股票列表</h2>
          <p className="text-sm text-gray-500">共 {list.length} 只股票 · 每 30 秒自动刷新</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索代码 / 名称"
            className="px-3 py-2 border border-gray-200 rounded-md text-sm w-48 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {sortOptions.map((o) => (
              <option key={o.key} value={o.key}>{o.label}</option>
            ))}
          </select>
          <button
            onClick={() => setOrder(order === 'desc' ? 'asc' : 'desc')}
            className="px-3 py-2 border border-gray-200 rounded-md text-sm bg-white hover:bg-gray-50"
          >
            {order === 'desc' ? '↓ 降序' : '↑ 升序'}
          </button>
          <button
            onClick={load}
            className="px-3 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            刷新
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <tr>
                {headers.map((h) => (
                  <th key={h.key} className="px-3 py-3 text-right font-medium whitespace-nowrap first:text-left">
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && !list.length ? (
                <tr>
                  <td colSpan={headers.length} className="py-10 text-center text-gray-400">加载中…</td>
                </tr>
              ) : list.length === 0 ? (
                <tr>
                  <td colSpan={headers.length} className="py-10 text-center text-gray-400">暂无匹配股票</td>
                </tr>
              ) : (
                list.map((s) => (
                  <tr key={s.code} className="border-b border-gray-50 hover:bg-blue-50/30 transition">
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
                    <td className="px-3 py-3 text-right">{formatNumber(s.open)}</td>
                    <td className="px-3 py-3 text-right text-up">{formatNumber(s.high)}</td>
                    <td className="px-3 py-3 text-right text-down">{formatNumber(s.low)}</td>
                    <td className="px-3 py-3 text-right">{formatAmount(s.amount)}</td>
                    <td className="px-3 py-3 text-right">{formatVolume(s.volume)}</td>
                    <td className="px-3 py-3 text-right">{formatNumber(s.turnover, 2)}%</td>
                    <td className="px-3 py-3 text-right">{formatNumber(s.amplitude, 2)}%</td>
                    <td className="px-3 py-3 text-right">{formatNumber(s.pe, 2)}</td>
                    <td className="px-3 py-3 text-right">
                      <button
                        onClick={() => toggle(s.code)}
                        className={`px-2 py-1 rounded text-xs border ${has(s.code) ? 'bg-yellow-100 border-yellow-300 text-yellow-800' : 'border-gray-200 text-gray-500 hover:bg-yellow-50'}`}
                      >
                        {has(s.code) ? '★ 已加' : '＋ 自选'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
