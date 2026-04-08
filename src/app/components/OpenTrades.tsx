import { X } from 'lucide-react';
import { Trade } from '../types/trading';

interface OpenTradesProps {
  trades: Trade[];
  onCloseTrade: (tradeId: string) => void;
}

export default function OpenTrades({ trades, onCloseTrade }: OpenTradesProps) {
  if (trades.length === 0) {
    return (
      <div className="bg-zinc-900 rounded-lg p-8 text-center">
        <p className="text-zinc-500">No open trades</p>
        <p className="text-sm text-zinc-600 mt-1">Execute a trade to get started</p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-zinc-950 border-b border-zinc-800">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-400">Asset</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-400">Type</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Entry</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Current</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Lot Size</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">P&L</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">SL</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">TP</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-zinc-400">Action</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => {
              const priceDiff = trade.type === 'buy'
                ? trade.currentPrice - trade.entryPrice
                : trade.entryPrice - trade.currentPrice;
              const profit = priceDiff * trade.lotSize * 100000;
              const isProfit = profit >= 0;

              return (
                <tr key={trade.id} className="border-b border-zinc-800 hover:bg-zinc-800/50">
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
                  <td className="px-4 py-3 text-right text-sm text-white font-medium">
                    {trade.currentPrice.toFixed(4)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-zinc-300">
                    {trade.lotSize}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-bold">
                    <span className={isProfit ? 'text-emerald-500' : 'text-red-500'}>
                      {isProfit ? '+' : ''}${profit.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-zinc-400">
                    {trade.stopLoss ? trade.stopLoss.toFixed(4) : '-'}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-zinc-400">
                    {trade.takeProfit ? trade.takeProfit.toFixed(4) : '-'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => onCloseTrade(trade.id)}
                      className="p-1 hover:bg-zinc-700 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-zinc-400" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
