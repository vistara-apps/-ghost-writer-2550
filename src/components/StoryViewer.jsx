import React from 'react';
import { X, Share2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function StoryViewer({ isOpen, onClose, story }) {
  if (!story) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Ghost Writer Story: ${story.title}`,
        text: story.fullText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(story.fullText);
      alert('Story copied to clipboard!');
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([`${story.title}\n\n${story.fullText}\n\nCreated collaboratively on Ghost Writer`], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${story.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="cyber-card rounded-xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold neon-text">{story.title}</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2 text-gray-400 hover:text-neon-blue transition-colors"
                  title="Share story"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 text-gray-400 hover:text-neon-blue transition-colors"
                  title="Download story"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-cyber-light rounded-lg p-4">
                <h3 className="text-lg font-semibold text-neon-blue mb-2">The Complete Story</h3>
                <p className="text-gray-300 leading-relaxed">
                  {story.fullText}
                </p>
              </div>

              {story.contributions && story.contributions.length > 0 && (
                <div className="bg-cyber-light rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-neon-purple mb-4">Contributors</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {story.contributions.map((contribution, index) => (
                      <div key={index} className="flex items-center justify-between bg-cyber-gray rounded-lg p-3">
                        <span className="text-white font-medium">"{contribution.word}"</span>
                        <span className="text-xs text-gray-400">{contribution.author}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-neon-blue bg-opacity-10 rounded-lg p-4 border border-neon-blue border-opacity-30">
                <h3 className="text-lg font-semibold text-neon-blue mb-2">🎉 Celebration!</h3>
                <p className="text-sm text-gray-300">
                  This story was created collaboratively by {story.contributors} community members. 
                  Each contributor will receive an NFT representing their unique word contribution to this permanent piece of digital folklore.
                </p>
              </div>

              <div className="text-center">
                <button
                  onClick={onClose}
                  className="neon-border rounded-lg py-2 px-6 text-neon-blue font-semibold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300"
                >
                  Close Story
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}