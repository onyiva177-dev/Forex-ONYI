import { Asset, Candle, Timeframe } from '../types/trading';

export const ASSETS: Asset[] = [
  // Forex - Major
  { id: 'eurusd', name: 'Euro / US Dollar', symbol: 'EUR/USD', category: 'forex', currentPrice: 1.0850, change: 0.0023, changePercent: 0.21, volatility: 0.65, spread: 0.0001, session: 'London' },
  { id: 'gbpusd', name: 'British Pound / US Dollar', symbol: 'GBP/USD', category: 'forex', currentPrice: 1.2645, change: -0.0045, changePercent: -0.35, volatility: 0.85, spread: 0.0002, session: 'London' },
  { id: 'usdjpy', name: 'US Dollar / Japanese Yen', symbol: 'USD/JPY', category: 'forex', currentPrice: 149.85, change: 0.45, changePercent: 0.30, volatility: 0.70, spread: 0.01, session: 'Tokyo' },

  // Forex - Minor
  { id: 'eurgbp', name: 'Euro / British Pound', symbol: 'EUR/GBP', category: 'forex', currentPrice: 0.8580, change: 0.0012, changePercent: 0.14, volatility: 0.55, spread: 0.0002 },
  { id: 'audcad', name: 'Australian Dollar / Canadian Dollar', symbol: 'AUD/CAD', category: 'forex', currentPrice: 0.9125, change: -0.0028, changePercent: -0.31, volatility: 0.60, spread: 0.0003 },

  // Forex - Exotic
  { id: 'usdzar', name: 'US Dollar / South African Rand', symbol: 'USD/ZAR', category: 'forex', currentPrice: 18.4520, change: 0.1250, changePercent: 0.68, volatility: 1.20, spread: 0.005 },
  { id: 'usdtry', name: 'US Dollar / Turkish Lira', symbol: 'USD/TRY', category: 'forex', currentPrice: 32.1580, change: 0.2840, changePercent: 0.89, volatility: 1.50, spread: 0.008 },

  // Metals
  { id: 'xauusd', name: 'Gold', symbol: 'XAU/USD', category: 'metals', currentPrice: 2045.50, change: 12.30, changePercent: 0.61, volatility: 1.10, spread: 0.50 },
  { id: 'xagusd', name: 'Silver', symbol: 'XAG/USD', category: 'metals', currentPrice: 24.15, change: -0.18, changePercent: -0.74, volatility: 1.30, spread: 0.03 },

  // Indices
  { id: 'us30', name: 'Dow Jones Industrial Average', symbol: 'US30', category: 'indices', currentPrice: 38450.20, change: 145.80, changePercent: 0.38, volatility: 0.75, spread: 2.0, session: 'New York' },
  { id: 'nas100', name: 'NASDAQ 100', symbol: 'NAS100', category: 'indices', currentPrice: 17890.45, change: -85.20, changePercent: -0.47, volatility: 0.95, spread: 1.5, session: 'New York' },
  { id: 'spx', name: 'S&P 500', symbol: 'SPX', category: 'indices', currentPrice: 5125.30, change: 22.50, changePercent: 0.44, volatility: 0.70, spread: 0.5, session: 'New York' },
];

export function generateHistoricalCandles(
  basePrice: number,
  volatility: number,
  count: number = 100
): Candle[] {
  const candles: Candle[] = [];
  let currentPrice = basePrice;
  const now = Date.now();

  for (let i = count; i > 0; i--) {
    const open = currentPrice;
    const changePercent = (Math.random() - 0.5) * volatility * 2;
    const close = open * (1 + changePercent / 100);

    const high = Math.max(open, close) * (1 + Math.random() * volatility / 200);
    const low = Math.min(open, close) * (1 - Math.random() * volatility / 200);

    candles.push({
      time: now - i * 60000,
      open,
      high,
      low,
      close,
      volume: Math.floor(Math.random() * 1000000 + 500000),
    });

    currentPrice = close;
  }

  return candles;
}

export function updateCandle(
  lastCandle: Candle,
  volatility: number
): Candle {
  const changePercent = (Math.random() - 0.5) * volatility * 2;
  const close = lastCandle.close * (1 + changePercent / 100);

  return {
    time: Date.now(),
    open: lastCandle.close,
    high: Math.max(lastCandle.close, close) * (1 + Math.random() * volatility / 200),
    low: Math.min(lastCandle.close, close) * (1 - Math.random() * volatility / 200),
    close,
    volume: Math.floor(Math.random() * 1000000 + 500000),
  };
}

export function calculateSMA(candles: Candle[], period: number): number[] {
  const sma: number[] = [];

  for (let i = 0; i < candles.length; i++) {
    if (i < period - 1) {
      sma.push(0);
      continue;
    }

    const sum = candles
      .slice(i - period + 1, i + 1)
      .reduce((acc, candle) => acc + candle.close, 0);

    sma.push(sum / period);
  }

  return sma;
}

export function calculateEMA(candles: Candle[], period: number): number[] {
  const ema: number[] = [];
  const multiplier = 2 / (period + 1);

  const sma = candles.slice(0, period).reduce((acc, c) => acc + c.close, 0) / period;
  ema.push(sma);

  for (let i = 1; i < candles.length; i++) {
    const value = (candles[i].close - ema[i - 1]) * multiplier + ema[i - 1];
    ema.push(value);
  }

  return ema;
}

export function calculateRSI(candles: Candle[], period: number = 14): number[] {
  const rsi: number[] = [];

  for (let i = 0; i < period; i++) {
    rsi.push(0);
  }

  for (let i = period; i < candles.length; i++) {
    let gains = 0;
    let losses = 0;

    for (let j = 0; j < period; j++) {
      const change = candles[i - j].close - candles[i - j - 1].close;
      if (change > 0) {
        gains += change;
      } else {
        losses -= change;
      }
    }

    const avgGain = gains / period;
    const avgLoss = losses / period;

    const rs = avgGain / avgLoss;
    const rsiValue = 100 - (100 / (1 + rs));

    rsi.push(rsiValue);
  }

  return rsi;
}

export function generateNewsEvent(): { title: string; impact: 'high' | 'medium' | 'low' } | null {
  if (Math.random() > 0.95) {
    const events = [
      { title: 'FED Interest Rate Decision', impact: 'high' as const },
      { title: 'Non-Farm Payrolls Report', impact: 'high' as const },
      { title: 'Inflation Data Released', impact: 'high' as const },
      { title: 'Central Bank Speech', impact: 'medium' as const },
      { title: 'GDP Growth Report', impact: 'medium' as const },
      { title: 'Trade Balance Data', impact: 'low' as const },
    ];

    return events[Math.floor(Math.random() * events.length)];
  }

  return null;
}
