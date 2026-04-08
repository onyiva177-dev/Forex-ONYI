import { X, BookOpen, Trophy as TrophyIcon, Target, CheckCircle } from 'lucide-react';
import { Lesson, Challenge } from '../types/trading';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface LearningPanelProps {
  lessons: Lesson[];
  challenges: Challenge[];
  onClose: () => void;
  onCompleteLesson: (lessonId: string) => void;
}

export default function LearningPanel({
  lessons,
  challenges,
  onClose,
  onCompleteLesson,
}: LearningPanelProps) {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [activeTab, setActiveTab] = useState<'lessons' | 'challenges'>('lessons');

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
        className="bg-zinc-950 rounded-xl border border-zinc-800 w-full max-w-4xl max-h-[90vh] flex flex-col"
      >
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Learning Center</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        <div className="flex border-b border-zinc-800">
          <button
            onClick={() => setActiveTab('lessons')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === 'lessons'
                ? 'text-emerald-500 border-b-2 border-emerald-500'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 inline mr-2" />
            Lessons
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === 'challenges'
                ? 'text-emerald-500 border-b-2 border-emerald-500'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Target className="w-4 h-4 inline mr-2" />
            Challenges
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'lessons' && (
            <AnimatePresence mode="wait">
              {selectedLesson ? (
                <motion.div
                  key="lesson-detail"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <button
                    onClick={() => setSelectedLesson(null)}
                    className="text-sm text-emerald-500 hover:text-emerald-400 mb-4"
                  >
                    ← Back to lessons
                  </button>

                  <div className="bg-zinc-900 rounded-lg p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {selectedLesson.title}
                    </h3>
                    <p className="text-zinc-400 mb-6">{selectedLesson.description}</p>

                    <div className="prose prose-invert max-w-none">
                      {selectedLesson.content.split('\n').map((line, index) => {
                        if (line.startsWith('# ')) {
                          return (
                            <h1 key={index} className="text-2xl font-bold text-white mt-6 mb-3">
                              {line.substring(2)}
                            </h1>
                          );
                        }
                        if (line.startsWith('## ')) {
                          return (
                            <h2 key={index} className="text-xl font-bold text-white mt-5 mb-2">
                              {line.substring(3)}
                            </h2>
                          );
                        }
                        if (line.startsWith('### ')) {
                          return (
                            <h3 key={index} className="text-lg font-bold text-emerald-500 mt-4 mb-2">
                              {line.substring(4)}
                            </h3>
                          );
                        }
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return (
                            <p key={index} className="text-white font-bold mt-3">
                              {line.replace(/\*\*/g, '')}
                            </p>
                          );
                        }
                        if (line.startsWith('- ')) {
                          return (
                            <li key={index} className="text-zinc-300 ml-6 mt-1">
                              {line.substring(2)}
                            </li>
                          );
                        }
                        if (line.trim() === '') {
                          return <div key={index} className="h-2" />;
                        }
                        return (
                          <p key={index} className="text-zinc-300 mt-2">
                            {line}
                          </p>
                        );
                      })}
                    </div>

                    {!selectedLesson.completed && (
                      <button
                        onClick={() => {
                          onCompleteLesson(selectedLesson.id);
                          setSelectedLesson(null);
                        }}
                        className="mt-6 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white font-medium transition-colors"
                      >
                        Complete Lesson
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="lesson-list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 gap-4"
                >
                  {lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => setSelectedLesson(lesson)}
                      className="bg-zinc-900 rounded-lg p-6 text-left hover:bg-zinc-800 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-white mb-2">
                            {lesson.title}
                          </h3>
                          <p className="text-sm text-zinc-400">{lesson.description}</p>
                        </div>
                        {lesson.completed && (
                          <CheckCircle className="w-5 h-5 text-emerald-500 ml-4 flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {activeTab === 'challenges' && (
            <div className="grid grid-cols-1 gap-4">
              {challenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className={`bg-zinc-900 rounded-lg p-6 border-2 ${
                    challenge.completed
                      ? 'border-emerald-500/30'
                      : 'border-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2">
                        {challenge.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mb-3">
                        {challenge.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm text-zinc-300">{challenge.goal}</span>
                      </div>
                    </div>
                    {challenge.completed && (
                      <CheckCircle className="w-6 h-6 text-emerald-500 ml-4 flex-shrink-0" />
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                    <div className="flex items-center gap-2">
                      <TrophyIcon className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium text-white">
                        +{challenge.reward} XP
                      </span>
                    </div>
                    {!challenge.completed && (
                      <span className="text-xs text-zinc-500">In Progress</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
