// ============================================================================
// A股市场信息聚合平台 - 后端服务
// ============================================================================
// 说明：默认使用本地Mock数据，确保零依赖可直接运行
//       如需接入真实数据，请在 config.js 中启用 akshare 并安装 python3 环境
// ============================================================================

import express from 'express';
import cors from 'cors';
import {
  getIndices,
  getStockList,
  getStockDetail,
  getStockKline,
  getStockTick,
  getPreMarket,
  getAfterMarket,
  getWatchlistQuote
} from './data.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// 健康检查
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 主要指数
app.get('/api/indices', (_req, res) => {
  res.json(getIndices());
});

// 股票列表（全市场）
// query: sort (change/amount/volume), order (desc/asc), keyword, limit
app.get('/api/stocks', (req, res) => {
  const { sort = 'change', order = 'desc', keyword = '', limit = '100' } = req.query;
  res.json(
    getStockList({
      sort: String(sort),
      order: String(order),
      keyword: String(keyword),
      limit: Number(limit)
    })
  );
});

// 股票详情（盘前+盘中+盘后）
app.get('/api/stock/:code', (req, res) => {
  const data = getStockDetail(req.params.code);
  if (!data) {
    res.status(404).json({ error: 'Stock not found' });
    return;
  }
  res.json(data);
});

// K线数据
// query: period (day/week/month), days (默认60)
app.get('/api/stock/:code/kline', (req, res) => {
  const { period = 'day', days = '60' } = req.query;
  const data = getStockKline(req.params.code, String(period), Number(days));
  res.json(data);
});

// 分时数据（当日）
app.get('/api/stock/:code/tick', (req, res) => {
  const data = getStockTick(req.params.code);
  res.json(data);
});

// 盘前数据（集合竞价）
app.get('/api/stock/:code/premarket', (req, res) => {
  const data = getPreMarket(req.params.code);
  res.json(data);
});

// 盘后数据（复盘+龙虎榜）
app.get('/api/stock/:code/aftermarket', (req, res) => {
  const data = getAfterMarket(req.params.code);
  res.json(data);
});

// 批量行情（用于自选股）
// query: codes (逗号分隔)
app.get('/api/watchlist', (req, res) => {
  const { codes = '' } = req.query;
  const list = String(codes)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  res.json(getWatchlistQuote(list));
});

// 热门榜 / 涨幅榜 / 跌幅榜
app.get('/api/ranking/:type', (req, res) => {
  const { type } = req.params;
  const { limit = '20' } = req.query;
  const stocks = getStockList({ sort: type === 'toplosers' ? 'change' : 'change', order: type === 'toplosers' ? 'asc' : 'desc', limit: Number(limit) });
  res.json(stocks);
});

app.listen(PORT, () => {
  console.log(`✅ 后端服务已启动: http://localhost:${PORT}`);
});
