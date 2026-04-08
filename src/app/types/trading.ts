export type AssetCategory = 'forex' | 'metals' | 'indices';

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  category: AssetCategory;
  currentPrice: number;
  change: number;
  changePercent: number;
  volatility: number;
  spread: number;
  session?: string;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type Timeframe = '1m' | '5m' | '15m' | '1H' | '4H' | '1D';

export interface Trade {
  id: string;
  assetId: string;
  assetSymbol: string;
  type: 'buy' | 'sell';
  entryPrice: number;
  currentPrice: number;
  lotSize: number;
  stopLoss?: number;
  takeProfit?: number;
  openTime: number;
  closeTime?: number;
  profit?: number;
  status: 'open' | 'closed';
}

export interface TradeHistory extends Trade {
  closeTime: number;
  closePrice: number;
  profit: number;
  status: 'closed';
}

export interface PlayerStats {
  balance: number;
  equity: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  winRate: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  averageRR: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  goal: string;
  reward: number;
  completed: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  completed: boolean;
}

export type IndicatorType = 'SMA' | 'EMA' | 'RSI' | 'MACD' | 'BB';

export interface Indicator {
  type: IndicatorType;
  enabled: boolean;
  settings?: Record<string, number>;
}
