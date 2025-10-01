import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, Volume2 } from 'lucide-react';

const ContentMonitor = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentProgress, setCurrentProgress] = useState(65);

  const currentContent = {
    title: "Brand Launch - Summer Collection",
    brand: "FashionCo",
    duration: "2:30",
    elapsed: "1:45",
    upNext: "Tech Review - New Gadgets"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-white font-semibold text-sm">LIVE STREAM</span>
            </div>
            <Volume2 className="w-4 h-4 text-green-400 animate-pulse" />
          </div>
          <div className="text-white/80 text-sm">
            Bangladesh Time: 10:00 AM - 10:00 PM
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-slate-600 dark:text-slate-300 mb-2">
            <span>Now Playing</span>
            <span>{currentContent.elapsed} / {currentContent.duration}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${currentProgress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full relative"
            >
              {/* Moving dot */}
              <motion.div
                animate={{ x: ["0%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg"
              />
            </motion.div>
          </div>
        </div>

        {/* Current Content */}
        <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-white text-lg">
                {currentContent.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                {currentContent.brand} • Playing now
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-800 dark:text-white">
                {currentContent.elapsed}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                of {currentContent.duration}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
          >
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.div
                  key="pause"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Pause className="w-6 h-6 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="play"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Play className="w-6 h-6 text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            <SkipForward className="w-4 h-4" />
            <span>Skip</span>
          </motion.button>
        </div>

        {/* Up Next */}
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Up next: <span className="font-semibold">{currentContent.upNext}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentMonitor;