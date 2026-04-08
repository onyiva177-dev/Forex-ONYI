import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Watchlist from './components/Watchlist';
import TradingChart from './components/TradingChart';
import TradePanel from './components/TradePanel';
import OpenTrades from './components/OpenTrades';
import PerformancePanel from './components/PerformancePanel';
import LearningPanel from './components/LearningPanel';
import AchievementsPanel from './components/AchievementsPanel';
import { Asset, Trade, TradeHistory, PlayerStats, Candle, Timeframe, Achievement, Lesson, Challenge } from './types/trading';
import { ASSETS, generateHistoricalCandles, updateCandle, generateNewsEvent } from './utils/marketSimulator';
import { ACHIEVEMENTS, LESSONS, CHALLENGES, calculateXPForLevel, calculateXPGain } from './utils/gamification';
import { toast } from 'sonner';
import { TrendingUp, Zap, Trophy } from 'lucide-react';

export default function App() {
  const [assets, setAssets] = useState<Asset[]>(ASSETS);
  const [selectedAsset, setSelectedAsset] = useState<Asset>(ASSETS[0]);
  const [candles, setCandles] = useState<Candle[]>([]);
  const [timeframe, setTimeframe] = useState<Timeframe>('1m');
  const [openTrades, setOpenTrades] = useState<Trade[]>([]);
  const [tradeHistory, setTradeHistory] = useState<TradeHistory[]>([]);
  const [stats, setStats] = useState<PlayerStats>({
    balance: 10000,
    equity: 10000,
    level: 1,
    xp: 0,
    xpToNextLevel: calculateXPForLevel(1),
    winRate: 0,
    totalTrades: 0,
    winningTrades: 0,
    losingTrades: 0,
    averageRR: 0,
  });
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const [lessons, setLessons] = useState<Lesson[]>(LESSONS);
  const [challenges, setChallenges] = useState<Challenge[]>(CHALLENGES);
  const [showLearning, setShowLearning] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [activeView, setActiveView] = useState<'trading' | 'performance'>('trading');

  useEffect(() => {
    const initialCandles = generateHistoricalCandles(
      selectedAsset.currentPrice,
      selectedAsset.volatility,
      100
    );
    setCandles(initialCandles);
  }, [selectedAsset]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCandles((prev) => {
        if (prev.length === 0) return prev;
        const lastCandle = prev[prev.length - 1];
        const newCandle = updateCandle(lastCandle, selectedAsset.volatility);
        return [...prev.slice(1), newCandle];
      });

      setAssets((prev) =>
        prev.map((asset) => {
          const change = (Math.random() - 0.5) * asset.volatility * 0.1;
          const newPrice = asset.currentPrice * (1 + change / 100);
          return {
            ...asset,
            currentPrice: newPrice,
            change: newPrice - asset.currentPrice,
            changePercent: (change / asset.currentPrice) * 100,
          };
        })
      );

      setOpenTrades((prev) =>
        prev.map((trade) => {
          const asset = assets.find((a) => a.id === trade.assetId);
          if (!asset) return trade;

          const updatedTrade = { ...trade, currentPrice: asset.currentPrice };

          if (trade.stopLoss) {
            const hitStopLoss = trade.type === 'buy'
              ? asset.currentPrice <= trade.stopLoss
              : asset.currentPrice >= trade.stopLoss;

            if (hitStopLoss) {
              closeTrade(trade.id, true);
            }
          }

          if (trade.takeProfit) {
            const hitTakeProfit = trade.type === 'buy'
              ? asset.currentPrice >= trade.takeProfit
              : asset.currentPrice <= trade.takeProfit;

            if (hitTakeProfit) {
              closeTrade(trade.id, false);
            }
          }

          return updatedTrade;
        })
      );

      const newsEvent = generateNewsEvent();
      if (newsEvent) {
        toast(newsEvent.title, {
          icon: <Zap className="w-4 h-4 text-yellow-500" />,
          description: `${newsEvent.impact.toUpperCase()} Impact - Expect increased volatility`,
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedAsset, assets]);

  const handleExecuteTrade = (tradeData: Omit<Trade, 'id' | 'currentPrice' | 'openTime' | 'status'>) => {
    const newTrade: Trade = {
      ...tradeData,
      id: `trade_${Date.now()}`,
      currentPrice: selectedAsset.currentPrice,
      openTime: Date.now(),
      status: 'open',
    };

    setOpenTrades((prev) => [...prev, newTrade]);

    toast.success('Trade Opened', {
      description: `${newTrade.type.toUpperCase()} ${newTrade.assetSymbol} at ${newTrade.entryPrice.toFixed(4)}`,
      icon: <TrendingUp className="w-4 h-4" />,
    });

    checkAndUnlockAchievement('first_trade');
  };

  const closeTrade = (tradeId: string, isStopLoss: boolean = false) => {
    const trade = openTrades.find((t) => t.id === tradeId);
    if (!trade) return;

    const closePrice = trade.currentPrice;
    const priceDiff = trade.type === 'buy'
      ? closePrice - trade.entryPrice
      : trade.entryPrice - closePrice;
    const profit = priceDiff * trade.lotSize * 100000;

    const closedTrade: TradeHistory = {
      ...trade,
      closeTime: Date.now(),
      closePrice,
      profit,
      status: 'closed',
    };

    setTradeHistory((prev) => [...prev, closedTrade]);
    setOpenTrades((prev) => prev.filter((t) => t.id !== tradeId));

    const newBalance = stats.balance + profit;
    const xpGained = calculateXPGain(profit, !!trade.stopLoss);

    setStats((prev) => {
      const newXP = prev.xp + xpGained;
      const newLevel = newXP >= prev.xpToNextLevel ? prev.level + 1 : prev.level;
      const totalTrades = prev.totalTrades + 1;
      const winningTrades = profit > 0 ? prev.winningTrades + 1 : prev.winningTrades;
      const losingTrades = profit <= 0 ? prev.losingTrades + 1 : prev.losingTrades;

      return {
        ...prev,
        balance: newBalance,
        equity: newBalance,
        xp: newLevel > prev.level ? newXP - prev.xpToNextLevel : newXP,
        level: newLevel,
        xpToNextLevel: calculateXPForLevel(newLevel),
        totalTrades,
        winningTrades,
        losingTrades,
        winRate: (winningTrades / totalTrades) * 100,
        averageRR: totalTrades > 0 ? 1.5 : 0,
      };
    });

    if (profit > 0) {
      toast.success('Trade Closed - Profit!', {
        description: `+$${profit.toFixed(2)} | +${xpGained} XP`,
        icon: <TrendingUp className="w-4 h-4 text-emerald-500" />,
      });
      checkAndUnlockAchievement('first_profit');
    } else {
      toast.error('Trade Closed - Loss', {
        description: `$${profit.toFixed(2)} | +${xpGained} XP`,
      });
    }

    if (stats.level < Math.floor(stats.xp / stats.xpToNextLevel) + 1) {
      toast('Level Up!', {
        description: `You reached Level ${stats.level + 1}!`,
        icon: <Trophy className="w-4 h-4 text-yellow-500" />,
      });
    }
  };

  const checkAndUnlockAchievement = (achievementId: string) => {
    setAchievements((prev) =>
      prev.map((achievement) => {
        if (achievement.id === achievementId && !achievement.unlocked) {
          toast('Achievement Unlocked!', {
            description: achievement.title,
            icon: <Trophy className="w-4 h-4 text-yellow-500" />,
          });
          return { ...achievement, unlocked: true, unlockedAt: Date.now() };
        }
        return achievement;
      })
    );
  };

  const handleCompleteLesson = (lessonId: string) => {
    setLessons((prev) =>
      prev.map((lesson) =>
        lesson.id === lessonId ? { ...lesson, completed: true } : lesson
      )
    );

    setStats((prev) => ({
      ...prev,
      xp: prev.xp + 100,
    }));

    toast.success('Lesson Completed!', {
      description: '+100 XP',
      icon: <Trophy className="w-4 h-4" />,
    });

    checkAndUnlockAchievement('lesson_complete');
  };

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      <Header
        stats={stats}
        onOpenAchievements={() => setShowAchievements(true)}
        onOpenLearning={() => setShowLearning(true)}
      />

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <div className="w-full lg:w-64 flex-shrink-0 max-h-64 lg:max-h-none overflow-y-auto">
          <Watchlist
            assets={assets}
            selectedAsset={selectedAsset}
            onSelectAsset={(asset) => {
              setSelectedAsset(asset);
              setActiveView('trading');
            }}
          />
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <div className="border-b border-zinc-800 px-4 md:px-6 py-3 flex gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveView('trading')}
              className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeView === 'trading'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              Trading
            </button>
            <button
              onClick={() => setActiveView('performance')}
              className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeView === 'performance'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              Performance
            </button>
          </div>

          {activeView === 'trading' ? (
            <>
              <div className="flex-1 min-h-0">
                <TradingChart
                  candles={candles}
                  timeframe={timeframe}
                  onTimeframeChange={setTimeframe}
                  assetSymbol={selectedAsset.symbol}
                />
              </div>

              <div className="border-t border-zinc-800 p-4 md:p-6 bg-zinc-950 overflow-x-auto">
                <h3 className="text-base md:text-lg font-semibold text-white mb-4">Open Positions</h3>
                <OpenTrades trades={openTrades} onCloseTrade={closeTrade} />
              </div>
            </>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              <PerformancePanel stats={stats} tradeHistory={tradeHistory} />
            </div>
          )}
        </div>

        <div className="w-full lg:w-80 flex-shrink-0 max-h-[50vh] lg:max-h-none overflow-y-auto">
          <TradePanel
            asset={selectedAsset}
            balance={stats.balance}
            onExecuteTrade={handleExecuteTrade}
          />
        </div>
      </div>

      <AnimatePresence>
        {showLearning && (
          <LearningPanel
            lessons={lessons}
            challenges={challenges}
            onClose={() => setShowLearning(false)}
            onCompleteLesson={handleCompleteLesson}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAchievements && (
          <AchievementsPanel
            achievements={achievements}
            onClose={() => setShowAchievements(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
