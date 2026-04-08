import { TrendingUp, TrendingDown, Flame } from 'lucide-react';
import { Asset } from '../types/trading';

interface WatchlistProps {
  assets: Asset[];
  selectedAsset: Asset | null;
  onSelectAsset: (asset: Asset) => void;
}

export default function Watchlist({ assets, selectedAsset, onSelectAsset }: WatchlistProps) {
  const categories = [
    { id: 'forex', label: 'Forex', emoji: '💱' },
    { id: 'metals', label: 'Metals', emoji: '🪙' },
    { id: 'indices', label: 'Indices', emoji: '📊' },
  ];

  return (
    <div className="h-full flex flex-col bg-zinc-950 border-r border-zinc-800">
      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-lg font-semibold text-white">Watchlist</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {categories.map((category) => {
          const categoryAssets = assets.filter(
            (asset) => asset.category === category.id
          );

          return (
            <div key={category.id} className="border-b border-zinc-900">
              <div className="px-4 py-2 bg-zinc-900/50">
                <p className="text-xs font-medium text-zinc-400">
                  {category.emoji} {category.label}
                </p>
              </div>

              {categoryAssets.map((asset) => {
                const isSelected = selectedAsset?.id === asset.id;
                const isPositive = asset.change >= 0;

                return (
                  <button
                    key={asset.id}
                    onClick={() => onSelectAsset(asset)}
                    className={`w-full px-4 py-3 flex items-center justify-between hover:bg-zinc-900/50 transition-colors ${
                      isSelected ? 'bg-zinc-900 border-l-2 border-emerald-500' : ''
                    }`}
                  >
                    <div className="flex flex-col items-start gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">
                          {asset.symbol}
                        </span>
                        {asset.volatility > 1 && (
                          <Flame className="w-3 h-3 text-orange-500" />
                        )}
                      </div>
                      <span className="text-xs text-zinc-500">{asset.name}</span>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <span className="text-sm font-medium text-white">
                        {asset.currentPrice.toFixed(
                          asset.category === 'forex' ? 4 : 2
                        )}
                      </span>
                      <div
                        className={`flex items-center gap-1 text-xs font-medium ${
                          isPositive ? 'text-emerald-500' : 'text-red-500'
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        <span>{isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
