import { Achievement, Lesson, Challenge } from '../types/trading';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_trade',
    title: 'First Trade',
    description: 'Execute your first trade',
    icon: 'TrendingUp',
    unlocked: false,
  },
  {
    id: 'first_profit',
    title: 'First Profit',
    description: 'Close a profitable trade',
    icon: 'DollarSign',
    unlocked: false,
  },
  {
    id: 'ten_wins',
    title: '10 Winning Trades',
    description: 'Close 10 profitable trades',
    icon: 'Trophy',
    unlocked: false,
  },
  {
    id: 'risk_master',
    title: 'Risk Master',
    description: 'Use Stop Loss on 20 consecutive trades',
    icon: 'Shield',
    unlocked: false,
  },
  {
    id: 'bull_run',
    title: 'Bull Run',
    description: 'Achieve 5 winning trades in a row',
    icon: 'TrendingUp',
    unlocked: false,
  },
  {
    id: 'diversified',
    title: 'Diversified Trader',
    description: 'Trade at least one asset from each category',
    icon: 'Globe',
    unlocked: false,
  },
  {
    id: 'gold_digger',
    title: 'Gold Digger',
    description: 'Make 10 profitable trades on Gold',
    icon: 'Gem',
    unlocked: false,
  },
  {
    id: 'lesson_complete',
    title: 'Student',
    description: 'Complete your first lesson',
    icon: 'BookOpen',
    unlocked: false,
  },
];

export const LESSONS: Lesson[] = [
  {
    id: 'what_is_forex',
    title: 'What is Forex?',
    description: 'Learn the basics of foreign exchange trading',
    content: `
# What is Forex?

Forex (Foreign Exchange) is the global marketplace for trading currencies. It's the largest and most liquid financial market in the world, with over $7 trillion traded daily.

## How It Works

When you trade forex, you're buying one currency while selling another. Currencies are traded in pairs, like EUR/USD (Euro vs US Dollar).

**Example:** If you buy EUR/USD at 1.0850, you're betting that the Euro will strengthen against the Dollar.

## Key Concepts

- **Pip:** The smallest price move (usually 0.0001)
- **Lot:** Standard trading size (1 lot = 100,000 units)
- **Spread:** The difference between buy and sell price
- **Leverage:** Ability to control large positions with small capital

## Major Currency Pairs

- EUR/USD (Euro/US Dollar) - Most traded pair
- GBP/USD (British Pound/US Dollar)
- USD/JPY (US Dollar/Japanese Yen)

Trading forex requires understanding market analysis, risk management, and emotional discipline.
    `,
    completed: false,
  },
  {
    id: 'risk_management',
    title: 'Risk Management',
    description: 'Master the art of protecting your capital',
    content: `
# Risk Management

The #1 rule in trading: **Protect your capital first, make profits second.**

## The 1-2% Rule

Never risk more than 1-2% of your account on a single trade. If you have $10,000, risk only $100-200 per trade.

## Stop Loss is Your Best Friend

A Stop Loss automatically closes your trade if the price moves against you. ALWAYS use one.

**Example:**
- Entry: $1.0850
- Stop Loss: $1.0830
- Risk: 20 pips

## Position Sizing

Calculate your lot size based on your risk tolerance:

**Formula:** Risk Amount ÷ (Stop Loss in pips × pip value) = Lot size

## Risk-to-Reward Ratio

Always aim for at least 1:2 ratio. If you risk $100, target $200+ profit.

## Golden Rules

1. Never risk more than you can afford to lose
2. Don't move your Stop Loss further away
3. Take partial profits when possible
4. Don't overtrade - quality over quantity

Remember: Professional traders focus on preserving capital, not chasing huge wins.
    `,
    completed: false,
  },
  {
    id: 'technical_analysis',
    title: 'Technical Analysis Basics',
    description: 'Learn to read charts and identify patterns',
    content: `
# Technical Analysis

Technical analysis is the study of price movements to predict future direction.

## Candlestick Patterns

Each candle shows four prices:
- **Open:** Starting price
- **High:** Highest price
- **Low:** Lowest price
- **Close:** Ending price

**Bullish Candle:** Close > Open (green)
**Bearish Candle:** Close < Open (red)

## Key Indicators

### Moving Averages (MA)
- Shows average price over time
- SMA: Simple Moving Average
- EMA: Exponential (more weight on recent prices)

### RSI (Relative Strength Index)
- Measures momentum (0-100)
- Above 70: Overbought (might fall)
- Below 30: Oversold (might rise)

### MACD
- Shows trend strength and direction
- Buy signal: MACD crosses above signal line
- Sell signal: MACD crosses below signal line

## Support & Resistance

- **Support:** Price level where buyers step in
- **Resistance:** Price level where sellers step in

## Trend Identification

- **Uptrend:** Higher highs and higher lows
- **Downtrend:** Lower highs and lower lows
- **Range:** Price bounces between support/resistance

Combine multiple indicators for better decisions. No single indicator is 100% accurate.
    `,
    completed: false,
  },
  {
    id: 'trading_psychology',
    title: 'Trading Psychology',
    description: 'Control emotions and develop discipline',
    content: `
# Trading Psychology

Trading is 20% strategy and 80% psychology. Your mindset determines success.

## Common Emotional Traps

### Fear of Missing Out (FOMO)
Jumping into trades because everyone else is winning. Wait for YOUR setup.

### Revenge Trading
Trying to quickly recover losses leads to bigger losses. Take a break after losses.

### Overconfidence
A few wins don't make you invincible. Stay humble and follow your plan.

### Analysis Paralysis
Overthinking leads to missed opportunities. Trust your strategy.

## Developing Discipline

1. **Have a Trading Plan**
   - Entry rules
   - Exit rules
   - Risk management
   - Trading hours

2. **Keep a Trading Journal**
   - What you traded
   - Why you entered
   - How you felt
   - What you learned

3. **Accept Losses**
   - Losses are part of trading
   - Focus on long-term consistency
   - A 60% win rate is excellent

4. **Don't Chase Perfection**
   - No one wins every trade
   - Aim for consistent profitability

## Mental Checklist

Before every trade, ask:
- Is this trade part of my strategy?
- Am I risking an acceptable amount?
- Do I have a clear exit plan?
- Am I trading based on analysis or emotion?

The best traders are calm, patient, and systematic. Emotion is the enemy of profit.
    `,
    completed: false,
  },
];

export const CHALLENGES: Challenge[] = [
  {
    id: 'challenge_1',
    title: 'Double Your Money',
    description: 'Starting balance: $1,000',
    goal: 'Reach $2,000 account balance',
    reward: 500,
    completed: false,
  },
  {
    id: 'challenge_2',
    title: 'Survive Volatility',
    description: 'Trade during high volatility without losing more than 10%',
    goal: 'Keep drawdown under 10% for 10 trades',
    reward: 300,
    completed: false,
  },
  {
    id: 'challenge_3',
    title: 'Consistency Challenge',
    description: 'Win 7 out of 10 trades',
    goal: 'Achieve 70% win rate',
    reward: 400,
    completed: false,
  },
  {
    id: 'challenge_4',
    title: 'Risk Manager',
    description: 'Complete 15 trades with proper stop losses',
    goal: 'Use Stop Loss on every trade',
    reward: 250,
    completed: false,
  },
  {
    id: 'challenge_5',
    title: 'Gold Rush',
    description: 'Make $500 profit trading only Gold',
    goal: 'Trade XAU/USD profitably',
    reward: 350,
    completed: false,
  },
];

export function calculateXPForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

export function calculateXPGain(profit: number, usedStopLoss: boolean): number {
  let xp = Math.abs(profit) * 0.1;

  if (profit > 0) {
    xp *= 2;
  }

  if (usedStopLoss) {
    xp *= 1.5;
  }

  return Math.floor(xp);
}

export function getLevelTitle(level: number): string {
  if (level < 5) return 'Beginner Trader';
  if (level < 10) return 'Intermediate Trader';
  if (level < 15) return 'Advanced Trader';
  if (level < 20) return 'Expert Trader';
  return 'Pro Trader';
}
