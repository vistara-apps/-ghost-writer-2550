import React, { useState } from 'react';
import { X, Wand2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAI } from '../hooks/useAI';

export function CreateStoryModal({ isOpen, onClose, onCreateStory }) {
  const [step, setStep] = useState(1);
  const [storyData, setStoryData] = useState({
    title: '',
    prompt: '',
    targetWords: 20
  });
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);

  const { createSession } = usePaymentContext();
  const { generateStoryPrompt, loading: aiLoading } = useAI();

  const handlePayment = async () => {
    try {
      setLoading(true);
      await createSession();
      setPaid(true);
      setStep(2);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePrompt = async () => {
    const prompt = await generateStoryPrompt();
    setStoryData(prev => ({ ...prev, prompt }));
  };

  const handleCreateStory = () => {
    if (!storyData.title.trim() || !storyData.prompt.trim()) {
      alert('Please fill in all fields');
      return;
    }

    onCreateStory({
      ...storyData,
      id: Date.now(),
      currentWords: 0,
      contributors: 0,
      timeLeft: '7 days',
      contributions: []
    });

    onClose();
    setStep(1);
    setPaid(false);
    setStoryData({ title: '', prompt: '', targetWords: 20 });
  };

  const resetModal = () => {
    onClose();
    setStep(1);
    setPaid(false);
    setStoryData({ title: '', prompt: '', targetWords: 20 });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
          onClick={resetModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="cyber-card rounded-xl p-6 w-full max-w-md"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold neon-text">Create New Story</h2>
              <button
                onClick={resetModal}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-white mb-2">Payment Required</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    To create a story and earn the right to start collaborative narratives, 
                    a small investment of <span className="text-neon-blue font-semibold">$0.05</span> is required.
                  </p>
                  <div className="bg-cyber-light rounded-lg p-4 mb-4">
                    <p className="text-xs text-gray-300">
                      This fee helps maintain story quality and builds community investment. 
                      All fees contribute to the shared liquidity pool that rewards contributors.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="w-full neon-border rounded-lg py-3 px-4 text-neon-blue font-semibold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing Payment...
                    </div>
                  ) : (
                    'Pay $0.05 to Create Story'
                  )}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Story Title
                  </label>
                  <input
                    type="text"
                    value={storyData.title}
                    onChange={(e) => setStoryData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-cyber-light border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-neon-blue focus:outline-none"
                    placeholder="Enter a captivating title..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Story Prompt
                  </label>
                  <div className="relative">
                    <textarea
                      value={storyData.prompt}
                      onChange={(e) => setStoryData(prev => ({ ...prev, prompt: e.target.value }))}
                      className="w-full bg-cyber-light border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-neon-blue focus:outline-none resize-none"
                      rows={4}
                      placeholder="Set the scene for your collaborative story..."
                    />
                    <button
                      onClick={handleGeneratePrompt}
                      disabled={aiLoading}
                      className="absolute bottom-2 right-2 p-2 text-neon-purple hover:text-neon-blue transition-colors"
                      title="Generate AI prompt"
                    >
                      {aiLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Wand2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Target Words: {storyData.targetWords}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    value={storyData.targetWords}
                    onChange={(e) => setStoryData(prev => ({ ...prev, targetWords: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Short (10)</span>
                    <span>Epic (50)</span>
                  </div>
                </div>

                <button
                  onClick={handleCreateStory}
                  className="w-full neon-border rounded-lg py-3 px-4 text-neon-blue font-semibold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300"
                >
                  Create Story
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}