import { useState } from 'react';
import { ArrowUpCircle, ArrowDownCircle, Calculator, AlertCircle } from 'lucide-react';
import { Asset, Trade } from '../types/trading';
import { motion } from 'motion/react';

interface TradePanelProps {
  asset: Asset;
  balance: number;
  onExecuteTrade: (trade: Omit<Trade, 'id' | 'currentPrice' | 'openTime' | 'status'>) => void;
}

export default function TradePanel({ asset, balance, onExecuteTrade }: TradePanelProps) {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [lotSize, setLotSize] = useState(0.01);
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');

  const pipValue = asset.category === 'forex' ? 0.0001 : (asset.category === 'metals' ? 0.01 : 0.1);
  const maxRisk = balance * 0.02;

  const calculateRisk = () => {
    if (!stopLoss) return 0;
    const slValue = parseFloat(stopLoss);
    const pips = Math.abs(asset.currentPrice - slValue) / pipValue;
    return pips * pipValue * lotSize * 100000;
  };

  const calculateReward = () => {
    if (!takeProfit) return 0;
    const tpValue = parseFloat(takeProfit);
    const pips = Math.abs(tpValue - asset.currentPrice) / pipValue;
    return pips * pipValue * lotSize * 100000;
  };

  const risk = calculateRisk();
  const reward = calculateReward();
  const riskReward = risk > 0 ? reward / risk : 0;

  const handleExecute = () => {
    onExecuteTrade({
      assetId: asset.id,
      assetSymbol: asset.symbol,
      type: tradeType,
      entryPrice: asset.currentPrice,
      lotSize,
      stopLoss: stopLoss ? parseFloat(stopLoss) : undefined,
      takeProfit: takeProfit ? parseFloat(takeProfit) : undefined,
    });

    setStopLoss('');
    setTakeProfit('');
  };

  return (
    <div className="h-full flex flex-col bg-zinc-950 border-l border-zinc-800">
      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-lg font-semibold text-white">Trade Panel</h2>
        <p className="text-sm text-zinc-400 mt-1">{asset.symbol}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="bg-zinc-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-zinc-400">Current Price</span>
            <span className="text-xl font-bold text-white">
              {asset.currentPrice.toFixed(asset.category === 'forex' ? 4 : 2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Spread: {asset.spread.toFixed(4)}</span>
            <span className="text-zinc-500">Volatility: {asset.volatility.toFixed(2)}%</span>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block">
            <span className="text-sm text-zinc-400 mb-2 block">Order Type</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTradeType('buy')}
                className={`py-3 rounded-lg font-medium transition-all ${
                  tradeType === 'buy'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                <ArrowUpCircle className="w-5 h-5 inline mr-2" />
                Buy
              </button>
              <button
                onClick={() => setTradeType('sell')}
                className={`py-3 rounded-lg font-medium transition-all ${
                  tradeType === 'sell'
                    ? 'bg-red-600 text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                <ArrowDownCircle className="w-5 h-5 inline mr-2" />
                Sell
              </button>
            </div>
          </label>

          <label className="block">
            <span className="text-sm text-zinc-400 mb-2 block">Lot Size</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              max="10"
              value={lotSize}
              onChange={(e) => setLotSize(parseFloat(e.target.value) || 0.01)}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-emerald-500"
            />
            <p className="text-xs text-zinc-500 mt-1">
              Standard lot = 100,000 units
            </p>
          </label>

          <label className="block">
            <span className="text-sm text-zinc-400 mb-2 block">Stop Loss (Optional)</span>
            <input
              type="number"
              step={pipValue}
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              placeholder={`e.g., ${(asset.currentPrice - (tradeType === 'buy' ? 50 : -50) * pipValue).toFixed(asset.category === 'forex' ? 4 : 2)}`}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500"
            />
          </label>

          <label className="block">
            <span className="text-sm text-zinc-400 mb-2 block">Take Profit (Optional)</span>
            <input
              type="number"
              step={pipValue}
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              placeholder={`e.g., ${(asset.currentPrice + (tradeType === 'buy' ? 100 : -100) * pipValue).toFixed(asset.category === 'forex' ? 4 : 2)}`}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500"
            />
          </label>
        </div>

        {(stopLoss || takeProfit) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 rounded-lg p-4 space-y-2"
          >
            <div className="flex items-center gap-2 text-emerald-500 mb-3">
              <Calculator className="w-4 h-4" />
              <span className="text-sm font-medium">Risk Calculator</span>
            </div>

            {stopLoss && (
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Risk</span>
                <span className={risk > maxRisk ? 'text-red-500 font-medium' : 'text-white'}>
                  ${risk.toFixed(2)}
                </span>
              </div>
            )}

            {takeProfit && (
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Potential Reward</span>
                <span className="text-emerald-500 font-medium">
                  ${reward.toFixed(2)}
                </span>
              </div>
            )}

            {stopLoss && takeProfit && (
              <div className="flex justify-between text-sm pt-2 border-t border-zinc-800">
                <span className="text-zinc-400">Risk:Reward</span>
                <span className={`font-medium ${riskReward >= 2 ? 'text-emerald-500' : riskReward >= 1 ? 'text-yellow-500' : 'text-red-500'}`}>
                  1:{riskReward.toFixed(2)}
                </span>
              </div>
            )}

            {risk > maxRisk && (
              <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg mt-3">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-red-500">
                  Risk exceeds recommended 2% of balance (${maxRisk.toFixed(2)})
                </p>
              </div>
            )}
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleExecute}
          className={`w-full py-4 rounded-lg font-bold text-white transition-colors ${
            tradeType === 'buy'
              ? 'bg-emerald-600 hover:bg-emerald-500'
              : 'bg-red-600 hover:bg-red-500'
          }`}
        >
          {tradeType === 'buy' ? 'Buy' : 'Sell'} {asset.symbol}
        </motion.button>

        <p className="text-xs text-center text-zinc-500">
          Always use stop loss to protect your capital
        </p>
      </div>
    </div>
  );
}
