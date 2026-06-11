import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactECharts from 'echarts-for-react';
import { fetchStockDetail, fetchKline, fetchTick } from '../api';
import type { StockDetail, KlineItem, TickItem } from '../types';
import { changeClass, changeSign, formatNumber, formatAmount, formatVolume } from '../utils';
import { useWatchlist } from '../context/WatchlistContext';

export default function StockDetail() {
  const { code = '' } = useParams<{ code: string }>();
  const [detail, setDetail] = useState<StockDetail | null>(null);
  const [kline, setKline] = useState<{ code: string; period: string; data: KlineItem[] }>({ code, period: 'day', data: [] });
  const [tick, setTick] = useState<{ code: string; preClose: number; data: TickItem[] }>({ code, preClose: 0, data: [] });
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'kline' | 'tick'>('kline');
  const { has, toggle } = useWatchlist();

  const load = async () => {
    setLoading(true);
    try {
      const [d, k, t] = await Promise.all([
        fetchStockDetail(code),
        fetchKline(code, period, 80),
        fetchTick(code)
      ]);
      setDetail(d);
      setKline(k);
      setTick(t);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, period]);

  const klineOption = useMemo(() => {
    const data = kline.data;
    const dates = data.map((d) => d.date);
    const values = data.map((d) => [d.open, d.close, d.low, d.high]);
    const volumes = data.map((d, i) => [i, d.volume, d.close >= d.open ? 1 : -1]);

    return {
      animation: false,
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' }
      },
      legend: { data: ['K线', 'MA5', 'MA20'] },
      grid: [
        { left: 60, right: 20, top: 40, height: '55%' },
        { left: 60, right: 20, top: '72%', height: '18%' }
      ],
      xAxis: [
        {
          type: 'category',
          data: dates,
          axisLine: { lineStyle: { color: '#ccc' } },
          axisLabel: { color: '#666' }
        },
        {
          type: 'category',
          gridIndex: 1,
          data: dates,
          axisLabel: { show: false }
        }
      ],
      yAxis: [
        { scale: true, splitLine: { lineStyle: { color: '#eee' } }, axisLabel: { color: '#666' } },
        { gridIndex: 1, splitNumber: 2, axisLabel: { show: false } }
      ],
      dataZoom: [
        { type: 'inside', xAxisIndex: [0, 1], start: 60, end: 100 },
        { type: 'slider', xAxisIndex: [0, 1], start: 60, end: 100, height: 20, bottom: 10 }
      ],
      series: [
        {
          name: 'K线',
          type: 'candlestick',
          data: values,
          itemStyle: {
            color: '#ef4444',
            color0: '#10b981',
            borderColor: '#ef4444',
            borderColor0: '#10b981'
          }
        },
        {
          name: 'MA5',
          type: 'line',
          data: calcMA(values, 5),
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 1, color: '#f59e0b' }
        },
        {
          name: 'MA20',
          type: 'line',
          data: calcMA(values, 5),
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 1, color: '#6366f1' }
        },
        {
          name: '成交量',
          type: 'bar',
          xAxisIndex: 1,
          yAxisIndex: 1,
          data: volumes,
          itemStyle: {
            color: (p: any) => (p.data[2] > 0 ? '#ef4444' : '#10b981')
          }
        }
      ]
    };
  }, [kline]);

  const tickOption = useMemo(() => {
    const data = tick.data;
    const times = data.map((d) => d.time);
    const prices = data.map((d) => d.price);
    const avg = data.map((d) => d.avgPrice);
    const pct = data.map((d) => ((d.price - tick.preClose) / tick.preClose) * 100);

    return {
      animation: false,
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const p = params[0];
          return `${p.axisValue}<br/>价格: ${p.data[1]?.toFixed(2) ?? '--'}<br/>涨幅: ${pct[p.dataIndex]?.toFixed(2) ?? '--'}%`;
        }
      },
      grid: { left: 60, right: 60, top: 30, bottom: 40 },
      xAxis: {
        type: 'category',
        data: times,
        axisLabel: { color: '#666', interval: Math.floor(times.length / 8) }
      },
      yAxis: [
        {
          scale: true,
          position: 'left',
          splitLine: { lineStyle: { color: '#eee' } },
          axisLabel: { color: '#666' }
        },
        {
          scale: true,
          position: 'right',
          axisLabel: {
            color: '#666',
            formatter: (v: number) => v.toFixed(2) + '%'
          }
        }
      ],
      series: [
        {
          name: '分时',
          type: 'line',
          data: prices.map((p, i) => [i, p]),
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 1.5, color: '#2563eb' },
          areaStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(37,99,235,0.25)' },
                { offset: 1, color: 'rgba(37,99,235,0.02)' }
              ]
            }
          }
        },
        {
          name: '均价',
          type: 'line',
          data: avg.map((p, i) => [i, p]),
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 1, color: '#f59e0b' }
        }
      ]
    };
  }, [tick]);

  if (loading && !detail) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-16 text-center text-gray-400">
        加载中…
      </div>
    );
  }

  if (!detail) {
    return <div className="max-w-7xl mx-auto px-6 py-16 text-center text-gray-500">未找到股票 {code}</div>;
  }

  const { preMarket, intraDay, afterMarket } = detail;

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-5">
      {/* 顶部标题区 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-800">{detail.basic.name}</h2>
              <span className="text-sm text-gray-400">{detail.basic.code}</span>
              <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                {detail.basic.market} · {detail.basic.industry}
              </span>
              <button
                onClick={() => toggle(code)}
                className={`text-sm px-3 py-1 rounded border ${has(code) ? 'bg-yellow-100 border-yellow-300 text-yellow-800' : 'border-gray-200 text-gray-500 hover:bg-yellow-50'}`}
              >
                {has(code) ? '★ 已加自选' : '＋ 加自选'}
              </button>
            </div>
            <div className="flex items-baseline gap-4 mt-3">
              <div className={`text-3xl font-bold ${changeClass(intraDay.changePct)}`}>
                {formatNumber(intraDay.price)}
              </div>
              <div className={`text-base font-semibold ${changeClass(intraDay.changePct)}`}>
                {changeSign(intraDay.changePct)}{formatNumber(intraDay.changeValue)}
                &nbsp;({changeSign(intraDay.changePct)}{formatNumber(intraDay.changePct, 2)}%)
              </div>
              {intraDay.limitUp && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">涨停</span>}
              {intraDay.limitDown && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">跌停</span>}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <StatBox label="今开" value={formatNumber(intraDay.open)} />
            <StatBox label="最高" value={formatNumber(intraDay.high)} valueClass="text-up" />
            <StatBox label="最低" value={formatNumber(intraDay.low)} valueClass="text-down" />
            <StatBox label="昨收" value={formatNumber(intraDay.preClose)} />
            <StatBox label="成交" value={formatAmount(intraDay.amount)} />
            <StatBox label="量" value={formatVolume(intraDay.volume)} />
            <StatBox label="换手" value={formatNumber(intraDay.turnover, 2) + '%'} />
            <StatBox label="振幅" value={formatNumber(intraDay.amplitude, 2) + '%'} />
          </div>
        </div>
      </div>

      {/* 图表区 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('kline')}
              className={`text-sm px-3 py-1.5 rounded ${activeTab === 'kline' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              K线图
            </button>
            <button
              onClick={() => setActiveTab('tick')}
              className={`text-sm px-3 py-1.5 rounded ${activeTab === 'tick' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              分时图
            </button>
          </div>
          {activeTab === 'kline' && (
            <div className="flex gap-1">
              {(['day', 'week', 'month'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`text-xs px-2.5 py-1 rounded ${period === p ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  {p === 'day' ? '日K' : p === 'week' ? '周K' : '月K'}
                </button>
              ))}
            </div>
          )}
        </div>
        <ReactECharts
          option={activeTab === 'kline' ? klineOption : tickOption}
          style={{ height: 460 }}
          notMerge
          lazyUpdate
        />
      </div>

      {/* 三时段对比 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 盘前 */}
        <div className="bg-gradient-to-br from-amber-50 to-white rounded-lg shadow-sm border border-amber-200 p-5">
          <h3 className="text-base font-semibold text-amber-800 mb-1">🕘 盘前数据</h3>
          <p className="text-xs text-amber-700 mb-4">{preMarket.period}</p>
          <div className="space-y-2.5 text-sm">
            <Row label="集合竞价开盘" value={formatNumber(preMarket.openPrice)} />
            <Row label="撮合参考价" value={formatNumber(preMarket.matchedPrice)} />
            <Row label="撮合量" value={formatVolume(preMarket.matchedVolume)} />
            <Row label="撮合额" value={formatAmount(preMarket.matchedAmount)} />
            <Row label="撤单量" value={formatVolume(preMarket.cancelVolume)} />
            <Row label="指示价" value={formatNumber(preMarket.indicativePrice)} />
            <Row label="竞价异动" value={preMarket.auctionAnomaly} valueClass={preMarket.auctionAnomaly === '异动' ? 'text-amber-700 font-semibold' : ''} />
            <div className="pt-3">
              <div className="text-xs text-gray-500 mb-1.5">买卖力度</div>
              <div className="flex h-5 rounded overflow-hidden bg-gray-100 border border-gray-200">
                <div className="bg-red-400 text-white text-xs flex items-center justify-center" style={{ width: `${Math.max(preMarket.buyRatio, 5)}%` }}>
                  买 {preMarket.buyRatio.toFixed(1)}%
                </div>
                <div className="bg-green-400 text-white text-xs flex items-center justify-center" style={{ width: `${Math.max(preMarket.sellRatio, 5)}%` }}>
                  卖 {preMarket.sellRatio.toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 盘中 */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg shadow-sm border border-blue-200 p-5">
          <h3 className="text-base font-semibold text-blue-800 mb-1">⏰ 盘中数据</h3>
          <p className="text-xs text-blue-700 mb-4">{intraDay.period}</p>
          <div className="space-y-2.5 text-sm">
            <Row label="主力净流入" value={formatAmount(intraDay.mainNetInflow)} valueClass={intraDay.mainNetInflow > 0 ? 'text-up' : 'text-down'} />
            <Row label="散户净流入" value={formatAmount(intraDay.retailNetInflow)} valueClass={intraDay.retailNetInflow > 0 ? 'text-up' : 'text-down'} />
            <div className="pt-2">
              <div className="text-xs text-gray-500 mb-1.5">五档盘口</div>
              <div className="space-y-1">
                {intraDay.bidAsk
                  .filter((b) => b.pos.startsWith('卖'))
                  .slice()
                  .reverse()
                  .map((b) => (
                    <div key={b.pos} className="flex justify-between text-xs bg-green-50 px-2 py-1 rounded">
                      <span className="text-gray-500">{b.pos}</span>
                      <span className="text-down">{formatNumber(b.price)}</span>
                      <span className="text-gray-600">{b.volume} 手</span>
                    </div>
                  ))}
                <div className="text-center py-1 text-xs font-semibold text-blue-700 bg-blue-50 rounded">
                  — 现价 {formatNumber(intraDay.price)} —
                </div>
                {intraDay.bidAsk
                  .filter((b) => b.pos.startsWith('买'))
                  .map((b) => (
                    <div key={b.pos} className="flex justify-between text-xs bg-red-50 px-2 py-1 rounded">
                      <span className="text-gray-500">{b.pos}</span>
                      <span className="text-up">{formatNumber(b.price)}</span>
                      <span className="text-gray-600">{b.volume} 手</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* 盘后 */}
        <div className="bg-gradient-to-br from-violet-50 to-white rounded-lg shadow-sm border border-violet-200 p-5">
          <h3 className="text-base font-semibold text-violet-800 mb-1">🕒 盘后复盘</h3>
          <p className="text-xs text-violet-700 mb-4">{afterMarket.period}</p>
          <div className="space-y-2 text-sm">
            {afterMarket.dailySummary.map((d) => (
              <Row key={d.label} label={d.label} value={String(d.value)} />
            ))}
            <div className="pt-2 border-t border-violet-100">
              <Row label="大宗交易次数" value={String(afterMarket.blockTrades)} />
              <Row label="大宗成交量" value={formatVolume(afterMarket.blockVolume)} />
              <Row label="大宗成交额" value={formatAmount(afterMarket.blockAmount)} />
              <Row label="大宗均价" value={formatNumber(afterMarket.blockAvgPrice)} />
            </div>
          </div>
        </div>
      </div>

      {/* 龙虎榜 */}
      {afterMarket.dragonTiger.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-3">🏆 龙虎榜席位</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {afterMarket.dragonTiger.map((r, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded border border-gray-100 bg-gray-50">
                <div>
                  <div className="text-sm font-medium text-gray-800">{r.seat}</div>
                  <div className={`text-xs ${r.type === '买入' ? 'text-up' : 'text-down'}`}>{r.type}</div>
                </div>
                <div className={`font-semibold ${r.type === '买入' ? 'text-up' : 'text-down'}`}>
                  {formatAmount(r.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function calcMA(values: number[][], n: number) {
  const res: (number | string)[] = [];
  for (let i = 0; i < values.length; i++) {
    if (i < n - 1) {
      res.push('-');
      continue;
    }
    let sum = 0;
    for (let j = 0; j < n; j++) sum += values[i - j][1];
    res.push(+(sum / n).toFixed(2));
  }
  return res;
}

function StatBox({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="text-right">
      <div className="text-xs text-gray-500">{label}</div>
      <div className={`font-semibold text-gray-800 ${valueClass}`}>{value}</div>
    </div>
  );
}

function Row({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-500">{label}</span>
      <span className={`font-medium text-gray-800 ${valueClass}`}>{value}</span>
    </div>
  );
}
