import { X, Trophy, Lock } from 'lucide-react';
import { Achievement } from '../types/trading';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

interface AchievementsPanelProps {
  achievements: Achievement[];
  onClose: () => void;
}

export default function AchievementsPanel({
  achievements,
  onClose,
}: AchievementsPanelProps) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-zinc-950 rounded-xl border border-zinc-800 w-full max-w-3xl max-h-[90vh] flex flex-col"
      >
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Achievements</h2>
            <p className="text-sm text-zinc-400 mt-1">
              {unlockedCount} of {achievements.length} unlocked
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => {
              const IconComponent = (Icons as any)[achievement.icon] || Trophy;

              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-zinc-900 rounded-lg p-6 border-2 transition-all ${
                    achievement.unlocked
                      ? 'border-yellow-500/50 shadow-lg shadow-yellow-500/10'
                      : 'border-zinc-800 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-lg ${
                        achievement.unlocked
                          ? 'bg-yellow-500/20 text-yellow-500'
                          : 'bg-zinc-800 text-zinc-600'
                      }`}
                    >
                      {achievement.unlocked ? (
                        <IconComponent className="w-6 h-6" />
                      ) : (
                        <Lock className="w-6 h-6" />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-1">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mb-3">
                        {achievement.description}
                      </p>

                      {achievement.unlocked && achievement.unlockedAt && (
                        <p className="text-xs text-yellow-500">
                          Unlocked on{' '}
                          {new Date(achievement.unlockedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
