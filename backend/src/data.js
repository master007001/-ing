// ============================================================================
// Mock数据生成层 - 模拟A股市场数据
// ============================================================================
// 默认启用 Mock 模式，平台可直接运行
// 若要接入真实数据，请安装: pip install akshare 并修改 index.js 的路由实现
// ============================================================================

// -------- 基础股票池（约80只，覆盖各行业龙头） --------------------------------

const STOCK_POOL = [
  { code: '600519', name: '贵州茅台', industry: '白酒', market: 'SH' },
  { code: '601318', name: '中国平安', industry: '保险', market: 'SH' },
  { code: '600036', name: '招商银行', industry: '银行', market: 'SH' },
  { code: '000858', name: '五粮液', industry: '白酒', market: 'SZ' },
  { code: '000001', name: '平安银行', industry: '银行', market: 'SZ' },
  { code: '600276', name: '恒瑞医药', industry: '医药', market: 'SH' },
  { code: '000333', name: '美的集团', industry: '家电', market: 'SZ' },
  { code: '002415', name: '海康威视', industry: '安防', market: 'SZ' },
  { code: '300750', name: '宁德时代', industry: '新能源', market: 'SZ' },
  { code: '601899', name: '紫金矿业', industry: '有色', market: 'SH' },
  { code: '600900', name: '长江电力', industry: '电力', market: 'SH' },
  { code: '601166', name: '兴业银行', industry: '银行', market: 'SH' },
  { code: '000002', name: '万科A', industry: '地产', market: 'SZ' },
  { code: '600000', name: '浦发银行', industry: '银行', market: 'SH' },
  { code: '601012', name: '隆基绿能', industry: '光伏', market: 'SH' },
  { code: '002594', name: '比亚迪', industry: '汽车', market: 'SZ' },
  { code: '600887', name: '伊利股份', industry: '食品饮料', market: 'SH' },
  { code: '601088', name: '中国神华', industry: '煤炭', market: 'SH' },
  { code: '600028', name: '中国石化', industry: '石油', market: 'SH' },
  { code: '601857', name: '中国石油', industry: '石油', market: 'SH' },
  { code: '600050', name: '中国联通', industry: '通信', market: 'SH' },
  { code: '600030', name: '中信证券', industry: '券商', market: 'SH' },
  { code: '601211', name: '国泰君安', industry: '券商', market: 'SH' },
  { code: '601628', name: '中国人寿', industry: '保险', market: 'SH' },
  { code: '600660', name: '福耀玻璃', industry: '汽车零部件', market: 'SH' },
  { code: '601398', name: '工商银行', industry: '银行', market: 'SH' },
  { code: '601288', name: '农业银行', industry: '银行', market: 'SH' },
  { code: '601988', name: '中国银行', industry: '银行', market: 'SH' },
  { code: '601668', name: '中国建筑', industry: '建筑', market: 'SH' },
  { code: '601766', name: '中国中车', industry: '轨道交通', market: 'SH' },
  { code: '600438', name: '北方华创', industry: '半导体', market: 'SH' },
  { code: '002475', name: '立讯精密', industry: '电子', market: 'SZ' },
  { code: '300059', name: '东方财富', industry: '金融科技', market: 'SZ' },
  { code: '000725', name: '京东方A', industry: '面板', market: 'SZ' },
  { code: '000651', name: '格力电器', industry: '家电', market: 'SZ' },
  { code: '002475', name: '歌尔股份', industry: '电子', market: 'SZ' },
  { code: '600031', name: '三一重工', industry: '工程机械', market: 'SH' },
  { code: '600309', name: '万华化学', industry: '化工', market: 'SH' },
  { code: '600406', name: '国电南瑞', industry: '电力设备', market: 'SH' },
  { code: '600585', name: '海螺水泥', industry: '水泥', market: 'SH' },
  { code: '000063', name: '中兴通讯', industry: '通信', market: 'SZ' },
  { code: '002352', name: '顺丰控股', industry: '物流', market: 'SZ' },
  { code: '002714', name: '牧原股份', industry: '养猪', market: 'SZ' },
  { code: '300760', name: '迈瑞医疗', industry: '医疗器械', market: 'SZ' },
  { code: '603288', name: '海天味业', industry: '调味品', market: 'SH' },
  { code: '600009', name: '上海机场', industry: '机场', market: 'SH' },
  { code: '000069', name: '华侨城A', industry: '文旅地产', market: 'SZ' },
  { code: '002027', name: '分众传媒', industry: '传媒', market: 'SZ' },
  { code: '300015', name: '爱尔眼科', industry: '医疗服务', market: 'SZ' },
  { code: '600703', name: '三安光电', industry: '半导体', market: 'SH' },
  { code: '603993', name: '洛阳钼业', industry: '有色', market: 'SH' },
  { code: '600745', name: '闻泰科技', industry: '半导体', market: 'SH' },
  { code: '002304', name: '洋河股份', industry: '白酒', market: 'SZ' },
  { code: '600547', name: '山东黄金', industry: '黄金', market: 'SH' },
  { code: '002371', name: '北方华创', industry: '半导体', market: 'SZ' },
  { code: '002050', name: '三花智控', industry: '汽车零部件', market: 'SZ' },
  { code: '600104', name: '上汽集团', industry: '汽车', market: 'SH' },
  { code: '601238', name: '广汽集团', industry: '汽车', market: 'SH' },
  { code: '601633', name: '长城汽车', industry: '汽车', market: 'SH' },
  { code: '000625', name: '长安汽车', industry: '汽车', market: 'SZ' },
  { code: '600196', name: '复星医药', industry: '医药', market: 'SH' },
  { code: '600276', name: '恒瑞医药', industry: '医药', market: 'SH' },
  { code: '002252', name: '上海莱士', industry: '医药', market: 'SZ' },
  { code: '002230', name: '科大讯飞', industry: '人工智能', market: 'SZ' },
  { code: '002241', name: '歌尔股份', industry: '电子', market: 'SZ' },
  { code: '600111', name: '北方稀土', industry: '稀土', market: 'SH' },
  { code: '600118', name: '中国稀土', industry: '稀土', market: 'SH' },
  { code: '002460', name: '赣锋锂业', industry: '锂电', market: 'SZ' },
  { code: '002466', name: '天齐锂业', industry: '锂电', market: 'SZ' },
  { code: '300274', name: '阳光电源', industry: '新能源', market: 'SZ' },
  { code: '002129', name: 'TCL中环', industry: '光伏', market: 'SZ' },
  { code: '002625', name: '大华股份', industry: '安防', market: 'SZ' },
  { code: '000568', name: '泸州老窖', industry: '白酒', market: 'SZ' },
  { code: '600779', name: '水井坊', industry: '白酒', market: 'SH' },
  { code: '600132', name: '重庆啤酒', industry: '啤酒', market: 'SH' },
  { code: '603198', name: '迎驾贡酒', industry: '白酒', market: 'SH' },
  { code: '601933', name: '永辉超市', industry: '零售', market: 'SH' },
  { code: '002697', name: '红旗连锁', industry: '零售', market: 'SZ' }
];

// 去重 & 固定种子生成
const uniqueStocks = STOCK_POOL.reduce((acc, s) => {
  if (!acc.find((x) => x.code === s.code)) acc.push(s);
  return acc;
}, []);

// 种子伪随机（保证同一股票同一会话下数据稳定）
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function seedFromCode(code) {
  return code.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
}

// -------- 生成单只股票实时数据 --------------------------------------------

function makeQuote(stock) {
  const rand = seededRandom(seedFromCode(stock.code) + Date.now() / 30000);
  // 模拟"基准价"：根据股票代码生成一个价格区间
  const basePrice = 5 + (seedFromCode(stock.code) % 200) + rand() * 30;
  const yesterdayClose = +basePrice.toFixed(2);
  // 今日涨跌幅 -5% ~ +6%
  const changePct = (rand() - 0.45) * 11;
  const price = +(yesterdayClose * (1 + changePct / 100)).toFixed(2);
  const changeValue = +(price - yesterdayClose).toFixed(2);
  const open = +(yesterdayClose * (1 + (rand() - 0.5) * 0.03)).toFixed(2);
  const high = +(Math.max(price, open) * (1 + rand() * 0.015)).toFixed(2);
  const low = +(Math.min(price, open) * (1 - rand() * 0.015)).toFixed(2);
  const volume = Math.floor((rand() * 8000 + 500) * 10000);
  const amount = Math.floor(volume * price);
  const turnover = +(rand() * 5 + 0.5).toFixed(2);
  const amplitude = +(((high - low) / yesterdayClose) * 100).toFixed(2);
  const pe = +(10 + rand() * 40).toFixed(2);
  const pb = +(0.8 + rand() * 5).toFixed(2);
  const marketCap = Math.floor(amount * 100 * (0.5 + rand()));

  return {
    code: stock.code,
    name: stock.name,
    industry: stock.industry,
    market: stock.market,
    price,
    changeValue,
    changePct: +changePct.toFixed(2),
    open,
    high,
    low,
    preClose: yesterdayClose,
    volume,
    amount,
    turnover,
    amplitude,
    pe,
    pb,
    marketCap
  };
}

// -------- 指数数据 ---------------------------------------------------------

export function getIndices() {
  const indices = [
    { code: '000001', name: '上证指数', base: 2900 },
    { code: '399001', name: '深证成指', base: 9200 },
    { code: '399006', name: '创业板指', base: 1850 },
    { code: '000016', name: '上证50', base: 2550 },
    { code: '000300', name: '沪深300', base: 3450 },
    { code: '000905', name: '中证500', base: 5300 }
  ];

  return indices.map((idx) => {
    const rand = seededRandom(seedFromCode(idx.code) + Date.now() / 45000);
    const changePct = (rand() - 0.5) * 4;
    const price = +(idx.base * (1 + changePct / 100)).toFixed(2);
    return {
      code: idx.code,
      name: idx.name,
      price,
      changePct: +changePct.toFixed(2),
      changeValue: +(price - idx.base).toFixed(2),
      volume: Math.floor(rand() * 1e10),
      amount: Math.floor(rand() * 1e11)
    };
  });
}

// -------- 股票列表 ---------------------------------------------------------

export function getStockList({ sort = 'change', order = 'desc', keyword = '', limit = 100 }) {
  let list = uniqueStocks.map(makeQuote);

  if (keyword.trim()) {
    const k = keyword.trim().toLowerCase();
    list = list.filter((s) => s.code.includes(k) || s.name.toLowerCase().includes(k));
  }

  const sortKey = sort === 'change' ? 'changePct' : sort === 'amount' ? 'amount' : sort === 'volume' ? 'volume' : sort === 'turnover' ? 'turnover' : sort === 'amplitude' ? 'amplitude' : 'changePct';

  list.sort((a, b) => (order === 'asc' ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]));

  return list.slice(0, limit);
}

// -------- 股票详情（含盘前/盘中/盘后三时段对比） --------------------------

export function getStockDetail(code) {
  const stock = uniqueStocks.find((s) => s.code === code);
  if (!stock) return null;

  const quote = makeQuote(stock);
  const rand = seededRandom(seedFromCode(code) * 3);

  // 盘前（集合竞价 09:15-09:25）
  const preMarket = {
    period: '盘前 · 集合竞价 09:15-09:25',
    openPrice: +(quote.preClose * (1 + (rand() - 0.5) * 0.03)).toFixed(2),
    matchedPrice: +(quote.preClose * (1 + (rand() - 0.4) * 0.04)).toFixed(2),
    matchedVolume: Math.floor(rand() * 500 * 10000),
    matchedAmount: Math.floor(rand() * 3000 * 10000),
    cancelVolume: Math.floor(rand() * 200 * 10000),
    indicativePrice: quote.open,
    auctionAnomaly: rand() > 0.7 ? '异动' : '正常',
    buyRatio: +(40 + rand() * 40).toFixed(1),
    sellRatio: +(40 + rand() * 40).toFixed(1)
  };
  preMarket.buyRatio = +(100 - preMarket.sellRatio).toFixed(1);

  // 盘中（连续竞价 09:30-11:30 / 13:00-15:00）
  const intraDay = {
    period: '盘中 · 连续竞价 09:30-11:30 / 13:00-15:00',
    price: quote.price,
    changeValue: quote.changeValue,
    changePct: quote.changePct,
    high: quote.high,
    low: quote.low,
    open: quote.open,
    preClose: quote.preClose,
    volume: quote.volume,
    amount: quote.amount,
    turnover: quote.turnover,
    amplitude: quote.amplitude,
    bidAsk: [
      { pos: '买1', price: +(quote.price - 0.01).toFixed(2), volume: Math.floor(rand() * 2000) },
      { pos: '买2', price: +(quote.price - 0.02).toFixed(2), volume: Math.floor(rand() * 3000) },
      { pos: '买3', price: +(quote.price - 0.03).toFixed(2), volume: Math.floor(rand() * 4000) },
      { pos: '买4', price: +(quote.price - 0.04).toFixed(2), volume: Math.floor(rand() * 5000) },
      { pos: '买5', price: +(quote.price - 0.05).toFixed(2), volume: Math.floor(rand() * 6000) },
      { pos: '卖1', price: +(quote.price + 0.01).toFixed(2), volume: Math.floor(rand() * 2000) },
      { pos: '卖2', price: +(quote.price + 0.02).toFixed(2), volume: Math.floor(rand() * 3000) },
      { pos: '卖3', price: +(quote.price + 0.03).toFixed(2), volume: Math.floor(rand() * 4000) },
      { pos: '卖4', price: +(quote.price + 0.04).toFixed(2), volume: Math.floor(rand() * 5000) },
      { pos: '卖5', price: +(quote.price + 0.05).toFixed(2), volume: Math.floor(rand() * 6000) }
    ],
    mainNetInflow: Math.floor((rand() - 0.4) * 5000 * 10000),
    retailNetInflow: Math.floor((rand() - 0.5) * 3000 * 10000),
    limitUp: quote.changePct >= 9.8,
    limitDown: quote.changePct <= -9.8
  };

  // 盘后（复盘 15:00-15:30 大宗交易 + 当日总结）
  const afterMarket = {
    period: '盘后 · 复盘 15:00-15:30',
    closePrice: quote.price,
    dayChange: quote.changePct,
    totalVolume: quote.volume,
    totalAmount: quote.amount,
    blockTrades: Math.floor(rand() * 5),
    blockVolume: Math.floor(rand() * 500 * 10000),
    blockAmount: Math.floor(rand() * 20000 * 10000),
    blockAvgPrice: +(quote.price * (0.97 + rand() * 0.05)).toFixed(2),
    dailySummary: [
      { label: '开盘价', value: quote.open },
      { label: '收盘价', value: quote.price },
      { label: '最高价', value: quote.high },
      { label: '最低价', value: quote.low },
      { label: '昨收价', value: quote.preClose },
      { label: '成交额(亿)', value: +(quote.amount / 1e8).toFixed(2) },
      { label: '成交量(万手)', value: Math.floor(quote.volume / 10000) },
      { label: '换手率(%)', value: quote.turnover },
      { label: '振幅(%)', value: quote.amplitude },
      { label: '市盈率(PE)', value: quote.pe },
      { label: '市净率(PB)', value: quote.pb },
      { label: '市值(亿)', value: Math.floor(quote.marketCap / 1e8) }
    ],
    dragonTiger:
      rand() > 0.75
        ? [
            { seat: '机构专用', type: '买入', amount: Math.floor(rand() * 8000 * 10000) },
            { seat: '东方财富拉萨团结路', type: '买入', amount: Math.floor(rand() * 5000 * 10000) },
            { seat: '华泰证券深圳益田路', type: '买入', amount: Math.floor(rand() * 4000 * 10000) },
            { seat: '中信证券总部(非营业场所)', type: '卖出', amount: Math.floor(rand() * 6000 * 10000) },
            { seat: '光大证券宁波解放南路', type: '卖出', amount: Math.floor(rand() * 4000 * 10000) }
          ]
        : []
  };

  return {
    basic: {
      code: stock.code,
      name: stock.name,
      industry: stock.industry,
      market: stock.market,
      pe: quote.pe,
      pb: quote.pb,
      marketCap: quote.marketCap
    },
    preMarket,
    intraDay,
    afterMarket
  };
}

// -------- K线数据 ---------------------------------------------------------

export function getStockKline(code, period = 'day', days = 60) {
  const stock = uniqueStocks.find((s) => s.code === code);
  if (!stock) return { code, data: [] };
  const rand = seededRandom(seedFromCode(code));
  const basePrice = 5 + (seedFromCode(code) % 200);

  const data = [];
  let price = basePrice;
  const today = new Date();
  const stepDays = period === 'day' ? 1 : period === 'week' ? 7 : 30;

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i * stepDays);
    const date = d.toISOString().slice(0, 10);
    const open = price;
    const change = (rand() - 0.48) * price * 0.04;
    const close = +(open + change).toFixed(2);
    const high = +(Math.max(open, close) * (1 + rand() * 0.015)).toFixed(2);
    const low = +(Math.min(open, close) * (1 - rand() * 0.015)).toFixed(2);
    const volume = Math.floor((rand() * 5000 + 500) * 10000);
    const amount = Math.floor(volume * close);
    data.push({ date, open, close, high, low, volume, amount });
    price = close;
  }
  return { code, period, data };
}

// -------- 分时数据 --------------------------------------------------------

export function getStockTick(code) {
  const stock = uniqueStocks.find((s) => s.code === code);
  if (!stock) return { code, data: [] };
  const rand = seededRandom(seedFromCode(code) + 7);
  const base = 5 + (seedFromCode(code) % 200);
  const times = [];
  // 上午 09:30 - 11:30
  for (let h = 9; h <= 11; h++) {
    const startMin = h === 9 ? 30 : 0;
    const endMin = h === 11 ? 30 : 59;
    for (let m = startMin; m <= endMin; m++) {
      times.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
  }
  // 下午 13:00 - 15:00
  for (let h = 13; h <= 15; h++) {
    const endMin = h === 15 ? 0 : 59;
    for (let m = 0; m <= endMin; m++) {
      times.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
  }

  let price = base;
  const data = times.map((t) => {
    price = +(price * (1 + (rand() - 0.5) * 0.003)).toFixed(2);
    return {
      time: t,
      price,
      avgPrice: +(price * (1 + (rand() - 0.5) * 0.002)).toFixed(2),
      volume: Math.floor(rand() * 5000),
      amount: Math.floor(rand() * 5000 * price)
    };
  });

  return {
    code,
    preClose: base,
    data
  };
}

// -------- 独立盘前/盘后查询（页面分时段调用）-----------------------------

export function getPreMarket(code) {
  const d = getStockDetail(code);
  return d ? { code, ...d.preMarket } : null;
}

export function getAfterMarket(code) {
  const d = getStockDetail(code);
  return d ? { code, ...d.afterMarket } : null;
}

// -------- 批量行情（自选股） ---------------------------------------------

export function getWatchlistQuote(codes) {
  if (!codes || !codes.length) return [];
  return codes
    .map((c) => {
      const stock = uniqueStocks.find((s) => s.code === c);
      return stock ? makeQuote(stock) : null;
    })
    .filter(Boolean);
}
