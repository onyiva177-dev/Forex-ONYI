import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TradeHistory, PlayerStats } from '../types/trading';
import { TrendingUp, TrendingDown, Target, BarChart3 } from 'lucide-react';

interface PerformancePanelProps {
  stats: PlayerStats;
  tradeHistory: TradeHistory[];
}

export default function PerformancePanel({ stats, tradeHistory }: PerformancePanelProps) {
  const equityCurve = tradeHistory.map((trade, index) => {
    const balance = tradeHistory
      .slice(0, index + 1)
      .reduce((acc, t) => acc + (t.profit || 0), 10000);

    return {
      trade: index + 1,
      balance: balance,
      time: new Date(trade.closeTime).toLocaleDateString(),
    };
  });

  const recentTrades = tradeHistory.slice(-10).reverse();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-zinc-900 rounded-lg p-4">
          <div className="flex items-center gap-2 text-emerald-500 mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-medium">Win Rate</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.winRate.toFixed(1)}%</p>
          <p className="text-xs text-zinc-500 mt-1">
            {stats.winningTrades} / {stats.totalTrades} trades
          </p>
        </div>

        <div className="bg-zinc-900 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-500 mb-2">
            <Target className="w-4 h-4" />
            <span className="text-xs font-medium">Avg R:R</span>
          </div>
          <p className="text-2xl font-bold text-white">1:{stats.averageRR.toFixed(2)}</p>
          <p className="text-xs text-zinc-500 mt-1">Risk-Reward Ratio</p>
        </div>

        <div className="bg-zinc-900 rounded-lg p-4">
          <div className="flex items-center gap-2 text-emerald-500 mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-medium">Winning Trades</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.winningTrades}</p>
          <p className="text-xs text-zinc-500 mt-1">Profitable positions</p>
        </div>

        <div className="bg-zinc-900 rounded-lg p-4">
          <div className="flex items-center gap-2 text-red-500 mb-2">
            <TrendingDown className="w-4 h-4" />
            <span className="text-xs font-medium">Losing Trades</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.losingTrades}</p>
          <p className="text-xs text-zinc-500 mt-1">Loss positions</p>
        </div>
      </div>

      {equityCurve.length > 0 && (
        <div className="bg-zinc-900 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            <h3 className="text-lg font-semibold text-white">Equity Curve</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={equityCurve}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis
                dataKey="trade"
                stroke="#71717a"
                style={{ fontSize: '12px' }}
                tickLine={false}
              />
              <YAxis
                stroke="#71717a"
                style={{ fontSize: '12px' }}
                tickLine={false}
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
                dataKey="balance"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="bg-zinc-900 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-800">
          <h3 className="text-lg font-semibold text-white">Trade History</h3>
        </div>

        {recentTrades.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-zinc-500">No closed trades yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-zinc-950 border-b border-zinc-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-400">Asset</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-400">Type</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Entry</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Exit</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Lot</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Profit/Loss</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-zinc-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentTrades.map((trade) => (
                  <tr key={trade.id} className="border-b border-zinc-800">
                    <td className="px-4 py-3 text-sm font-medium text-white">
                      {trade.assetSymbol}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          trade.type === 'buy'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {trade.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-zinc-300">
                      {trade.entryPrice.toFixed(4)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-zinc-300">
                      {trade.closePrice.toFixed(4)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm text-zinc-300">
                      {trade.lotSize}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-bold">
                      <span className={trade.profit && trade.profit >= 0 ? 'text-emerald-500' : 'text-red-500'}>
                        {trade.profit && trade.profit >= 0 ? '+' : ''}${trade.profit?.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-400">
                      {new Date(trade.closeTime).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
