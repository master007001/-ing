import axios from 'axios';
import type { IndexItem, StockQuote, StockDetail, KlineItem, TickItem, PreMarket, AfterMarket } from './types';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000
});

export const fetchIndices = () => api.get<IndexItem[]>('/indices').then((r) => r.data);

export const fetchStockList = (params: { sort?: string; order?: string; keyword?: string; limit?: number } = {}) =>
  api.get<StockQuote[]>('/stocks', { params }).then((r) => r.data);

export const fetchStockDetail = (code: string) =>
  api.get<StockDetail>(`/stock/${code}`).then((r) => r.data);

export const fetchKline = (code: string, period = 'day', days = 60) =>
  api.get<{ code: string; period: string; data: KlineItem[] }>(`/stock/${code}/kline`, { params: { period, days } }).then((r) => r.data);

export const fetchTick = (code: string) =>
  api.get<{ code: string; preClose: number; data: TickItem[] }>(`/stock/${code}/tick`).then((r) => r.data);

export const fetchPreMarket = (code: string) =>
  api.get<PreMarket & { code: string }>(`/stock/${code}/premarket`).then((r) => r.data);

export const fetchAfterMarket = (code: string) =>
  api.get<AfterMarket & { code: string }>(`/stock/${code}/aftermarket`).then((r) => r.data);

export const fetchWatchlist = (codes: string[]) =>
  api.get<StockQuote[]>(`/watchlist`, { params: { codes: codes.join(',') } }).then((r) => r.data);

export const fetchRanking = (type: 'topgainers' | 'toplosers', limit = 20) =>
  api.get<StockQuote[]>(`/ranking/${type}`, { params: { limit } }).then((r) => r.data);
