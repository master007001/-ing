export interface StockQuote {
  code: string;
  name: string;
  industry: string;
  market: string;
  price: number;
  changeValue: number;
  changePct: number;
  open: number;
  high: number;
  low: number;
  preClose: number;
  volume: number;
  amount: number;
  turnover: number;
  amplitude: number;
  pe: number;
  pb: number;
  marketCap: number;
}

export interface IndexItem {
  code: string;
  name: string;
  price: number;
  changePct: number;
  changeValue: number;
  volume: number;
  amount: number;
}

export interface BidAsk {
  pos: string;
  price: number;
  volume: number;
}

export interface PreMarket {
  period: string;
  openPrice: number;
  matchedPrice: number;
  matchedVolume: number;
  matchedAmount: number;
  cancelVolume: number;
  indicativePrice: number;
  auctionAnomaly: string;
  buyRatio: number;
  sellRatio: number;
}

export interface IntraDay {
  period: string;
  price: number;
  changeValue: number;
  changePct: number;
  high: number;
  low: number;
  open: number;
  preClose: number;
  volume: number;
  amount: number;
  turnover: number;
  amplitude: number;
  bidAsk: BidAsk[];
  mainNetInflow: number;
  retailNetInflow: number;
  limitUp: boolean;
  limitDown: boolean;
}

export interface AfterMarket {
  period: string;
  closePrice: number;
  dayChange: number;
  totalVolume: number;
  totalAmount: number;
  blockTrades: number;
  blockVolume: number;
  blockAmount: number;
  blockAvgPrice: number;
  dailySummary: { label: string; value: number }[];
  dragonTiger: { seat: string; type: string; amount: number }[];
}

export interface StockDetail {
  basic: {
    code: string;
    name: string;
    industry: string;
    market: string;
    pe: number;
    pb: number;
    marketCap: number;
  };
  preMarket: PreMarket;
  intraDay: IntraDay;
  afterMarket: AfterMarket;
}

export interface KlineItem {
  date: string;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
  amount: number;
}

export interface TickItem {
  time: string;
  price: number;
  avgPrice: number;
  volume: number;
  amount: number;
}
