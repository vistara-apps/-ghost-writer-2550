import React, { useState } from 'react';
import { X, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAI } from '../hooks/useAI';

export function ContributeModal({ isOpen, onClose, story, onContribute }) {
  const [word, setWord] = useState('');
  const [validating, setValidating] = useState(false);

  const { validateWord } = useAI();

  const handleContribute = async () => {
    if (!word.trim()) return;

    setValidating(true);
    try {
      const context = `${story.prompt} [Previous contributions hidden for collaborative surprise]`;
      const isValid = await validateWord(word.trim(), context);
      
      if (isValid) {
        onContribute(story.id, word.trim());
        setWord('');
        onClose();
      } else {
        alert('This word doesn\'t seem to fit the story context. Please try another word.');
      }
    } catch (error) {
      console.error('Validation error:', error);
      // Allow the word if validation fails
      onContribute(story.id, word.trim());
      setWord('');
      onClose();
    } finally {
      setValidating(false);
    }
  };

  const handleClose = () => {
    setWord('');
    onClose();
  };

  if (!story) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="cyber-card rounded-xl p-6 w-full max-w-md"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold neon-text">Contribute to Story</h2>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{story.title}</h3>
                <p className="text-gray-300 text-sm bg-cyber-light rounded-lg p-3">
                  {story.prompt}
                </p>
              </div>

              <div className="bg-cyber-light rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-2">
                  Progress: {story.currentWords}/{story.targetWords} words
                </p>
                <div className="w-full bg-cyber-gray rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-neon-blue to-neon-purple h-2 rounded-full"
                    style={{ width: `${(story.currentWords / story.targetWords) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-neon-orange bg-opacity-10 rounded-lg p-3 border border-neon-orange border-opacity-30">
                <p className="text-sm text-neon-orange">
                  🔒 <strong>Mystery Mode:</strong> Previous words are hidden until the story is complete. 
                  Trust the community and add your word!
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Word
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={word}
                    onChange={(e) => setWord(e.target.value.replace(/\s+/g, ''))}
                    onKeyPress={(e) => e.key === 'Enter' && handleContribute()}
                    className="flex-1 bg-cyber-light border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-neon-blue focus:outline-none"
                    placeholder="Enter one word..."
                    maxLength={20}
                  />
                  <button
                    onClick={handleContribute}
                    disabled={!word.trim() || validating}
                    className="neon-border rounded-lg py-2 px-4 text-neon-blue font-semibold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300 disabled:opacity-50"
                  >
                    {validating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Choose wisely! Your word will become part of the permanent story.
                </p>
              </div>

              <div className="text-center text-xs text-gray-400">
                <p>You'll receive an NFT representing your contribution when the story completes!</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}