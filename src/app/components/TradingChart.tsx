import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Candle, Timeframe, Indicator, IndicatorType } from '../types/trading';
import { calculateSMA, calculateEMA, calculateRSI } from '../utils/marketSimulator';
import { TrendingUp, Activity, BarChart3, Circle } from 'lucide-react';

interface TradingChartProps {
  candles: Candle[];
  timeframe: Timeframe;
  onTimeframeChange: (timeframe: Timeframe) => void;
  assetSymbol: string;
}

export default function TradingChart({
  candles,
  timeframe,
  onTimeframeChange,
  assetSymbol,
}: TradingChartProps) {
  const [indicators, setIndicators] = useState<Indicator[]>([
    { type: 'SMA', enabled: false, settings: { period: 20 } },
    { type: 'EMA', enabled: false, settings: { period: 12 } },
    { type: 'RSI', enabled: false, settings: { period: 14 } },
  ]);

  const timeframes: Timeframe[] = ['1m', '5m', '15m', '1H', '4H', '1D'];

  const toggleIndicator = (type: IndicatorType) => {
    setIndicators((prev) =>
      prev.map((ind) =>
        ind.type === type ? { ...ind, enabled: !ind.enabled } : ind
      )
    );
  };

  const chartData = candles.map((candle, index) => {
    const data: any = {
      time: new Date(candle.time).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }),
      price: candle.close,
      high: candle.high,
      low: candle.low,
      open: candle.open,
      close: candle.close,
    };

    const smaIndicator = indicators.find((i) => i.type === 'SMA' && i.enabled);
    if (smaIndicator) {
      const sma = calculateSMA(candles, smaIndicator.settings?.period || 20);
      data.sma = sma[index] || null;
    }

    const emaIndicator = indicators.find((i) => i.type === 'EMA' && i.enabled);
    if (emaIndicator) {
      const ema = calculateEMA(candles, emaIndicator.settings?.period || 12);
      data.ema = ema[index] || null;
    }

    return data;
  });

  const rsiIndicator = indicators.find((i) => i.type === 'RSI' && i.enabled);
  const rsiData = rsiIndicator
    ? candles.map((candle, index) => {
        const rsi = calculateRSI(candles, rsiIndicator.settings?.period || 14);
        return {
          time: new Date(candle.time).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }),
          rsi: rsi[index] || 0,
        };
      })
    : [];

  const lastCandle = candles[candles.length - 1];
  const previousCandle = candles[candles.length - 2];
  const priceChange = lastCandle && previousCandle ? lastCandle.close - previousCandle.close : 0;
  const priceChangePercent = previousCandle ? (priceChange / previousCandle.close) * 100 : 0;

  return (
    <div className="h-full flex flex-col bg-zinc-950">
      <div className="px-6 py-4 border-b border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{assetSymbol}</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xl font-bold text-white">
                {lastCandle?.close.toFixed(4)}
              </span>
              <span
                className={`text-sm font-medium ${
                  priceChange >= 0 ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(4)} ({priceChangePercent >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => onTimeframeChange(tf)}
                className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                  timeframe === tf
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Indicators:</span>
          <button
            onClick={() => toggleIndicator('SMA')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded transition-colors ${
              indicators.find((i) => i.type === 'SMA')?.enabled
                ? 'bg-blue-600/20 text-blue-400 border border-blue-600/40'
                : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800'
            }`}
          >
            <TrendingUp className="w-3 h-3" />
            SMA(20)
          </button>
          <button
            onClick={() => toggleIndicator('EMA')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded transition-colors ${
              indicators.find((i) => i.type === 'EMA')?.enabled
                ? 'bg-purple-600/20 text-purple-400 border border-purple-600/40'
                : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800'
            }`}
          >
            <Activity className="w-3 h-3" />
            EMA(12)
          </button>
          <button
            onClick={() => toggleIndicator('RSI')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded transition-colors ${
              indicators.find((i) => i.type === 'RSI')?.enabled
                ? 'bg-orange-600/20 text-orange-400 border border-orange-600/40'
                : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800'
            }`}
          >
            <BarChart3 className="w-3 h-3" />
            RSI(14)
          </button>
        </div>
      </div>

      <div className="flex-1 p-6">
        <ResponsiveContainer width="100%" height={rsiIndicator ? "65%" : "100%"}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis
              dataKey="time"
              stroke="#71717a"
              style={{ fontSize: '12px' }}
              tickLine={false}
            />
            <YAxis
              stroke="#71717a"
              style={{ fontSize: '12px' }}
              tickLine={false}
              domain={['auto', 'auto']}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#18181b',
                border: '1px solid #3f3f46',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelStyle={{ color: '#a1a1aa' }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
              animationDuration={300}
            />
            {indicators.find((i) => i.type === 'SMA' && i.enabled) && (
              <Line
                type="monotone"
                dataKey="sma"
                stroke="#3b82f6"
                strokeWidth={1.5}
                dot={false}
                strokeDasharray="5 5"
              />
            )}
            {indicators.find((i) => i.type === 'EMA' && i.enabled) && (
              <Line
                type="monotone"
                dataKey="ema"
                stroke="#a855f7"
                strokeWidth={1.5}
                dot={false}
                strokeDasharray="5 5"
              />
            )}
          </LineChart>
        </ResponsiveContainer>

        {rsiIndicator && (
          <div className="mt-4">
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={rsiData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis
                  dataKey="time"
                  stroke="#71717a"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#71717a"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                  domain={[0, 100]}
                  ticks={[0, 30, 70, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    border: '1px solid #3f3f46',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rsi"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey={() => 70}
                  stroke="#ef4444"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey={() => 30}
                  stroke="#10b981"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
