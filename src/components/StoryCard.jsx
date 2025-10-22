import React from 'react';
import { Clock, Users, Lock, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export function StoryCard({ story, onContribute, onView }) {
  const isComplete = story.currentWords >= story.targetWords;
  const progress = (story.currentWords / story.targetWords) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="cyber-card rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-neon-blue"
      onClick={isComplete ? onView : onContribute}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">{story.title}</h3>
          <p className="text-gray-300 text-sm line-clamp-2">{story.prompt}</p>
        </div>
        <div className="ml-4">
          {isComplete ? (
            <Eye className="w-5 h-5 text-neon-blue" />
          ) : (
            <Lock className="w-5 h-5 text-neon-orange" />
          )}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>{story.currentWords}/{story.targetWords} words</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="w-full bg-cyber-gray rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-neon-blue to-neon-purple h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{story.contributors}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{story.timeLeft}</span>
          </div>
        </div>
        
        <div className="text-sm">
          {isComplete ? (
            <span className="text-neon-blue font-medium">View Story</span>
          ) : (
            <span className="text-neon-orange font-medium">Contribute</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}