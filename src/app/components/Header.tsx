import { User, Trophy, TrendingUp, Zap } from 'lucide-react';
import { PlayerStats } from '../types/trading';
import { getLevelTitle } from '../utils/gamification';

interface HeaderProps {
  stats: PlayerStats;
  onOpenAchievements: () => void;
  onOpenLearning: () => void;
}

export default function Header({ stats, onOpenAchievements, onOpenLearning }: HeaderProps) {
  const xpPercent = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <div className="bg-zinc-950 border-b border-zinc-800 px-4 md:px-6 py-4">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 w-full lg:w-auto">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">Forex Trading Simulator</h1>
            <p className="text-xs md:text-sm text-zinc-400 mt-0.5">Practice trading without risk</p>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex flex-col">
              <span className="text-xs text-zinc-400">Balance</span>
              <span className="text-base md:text-lg font-bold text-white">
                ${stats.balance.toFixed(2)}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-zinc-400">Equity</span>
              <span className="text-base md:text-lg font-bold text-emerald-500">
                ${stats.equity.toFixed(2)}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-zinc-400">Win Rate</span>
              <span className="text-base md:text-lg font-bold text-white">
                {stats.winRate.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4 w-full lg:w-auto">
          <div className="flex items-center gap-2 md:gap-3 bg-zinc-900 rounded-lg px-3 md:px-4 py-2 flex-1 lg:flex-initial">
            <User className="w-4 h-4 md:w-5 md:h-5 text-emerald-500" />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs md:text-sm font-medium text-white">Level {stats.level}</span>
                <span className="text-xs text-zinc-400 hidden sm:inline">{getLevelTitle(stats.level)}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-20 md:w-32 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <span className="text-xs text-zinc-400 whitespace-nowrap">
                  {stats.xp}/{stats.xpToNextLevel}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenAchievements}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <Trophy className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
          </button>

          <button
            onClick={onOpenLearning}
            className="flex items-center gap-2 px-3 md:px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
          >
            <Zap className="w-4 h-4 md:w-5 md:h-5 text-white" />
            <span className="text-xs md:text-sm font-medium text-white">Learn</span>
          </button>
        </div>
      </div>
    </div>
  );
}
