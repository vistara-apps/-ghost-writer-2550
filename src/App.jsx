import React, { useState, useEffect } from 'react';
import { Plus, Book, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAccount } from 'wagmi';

import { Header } from './components/Header';
import { StoryCard } from './components/StoryCard';
import { CreateStoryModal } from './components/CreateStoryModal';
import { ContributeModal } from './components/ContributeModal';
import { StoryViewer } from './components/StoryViewer';

function App() {
  const { isConnected } = useAccount();
  const [stories, setStories] = useState([]);
  const [activeTab, setActiveTab] = useState('active');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [showViewerModal, setShowViewerModal] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);

  // Initialize with sample stories
  useEffect(() => {
    const sampleStories = [
      {
        id: 1,
        title: "The Midnight Library",
        prompt: "In a library that only appears at midnight, Sarah discovers books that haven't been written yet...",
        currentWords: 15,
        targetWords: 25,
        contributors: 8,
        timeLeft: "2 days",
        contributions: [
          { word: "mysterious", author: "0x1234...5678" },
          { word: "glowing", author: "0x2345...6789" },
          { word: "whispered", author: "0x3456...7890" },
        ]
      },
      {
        id: 2,
        title: "Digital Dreams",
        prompt: "A hacker discovers that their dreams are being uploaded to the cloud every night...",
        currentWords: 8,
        targetWords: 20,
        contributors: 4,
        timeLeft: "5 days",
        contributions: []
      },
      {
        id: 3,
        title: "The Last Garden",
        prompt: "In a world of concrete and steel, Maya finds the last secret garden hidden beneath the city...",
        currentWords: 30,
        targetWords: 30,
        contributors: 12,
        timeLeft: "Complete",
        fullText: "In a world of concrete and steel, Maya finds the last secret garden hidden beneath the city. Ancient vines wrapped around forgotten sculptures while mysterious flowers bloomed with an otherworldly luminescence. The garden whispered secrets of a time when nature and technology danced together in perfect harmony.",
        contributions: [
          { word: "Ancient", author: "0x1111...2222" },
          { word: "vines", author: "0x2222...3333" },
          { word: "wrapped", author: "0x3333...4444" },
          { word: "around", author: "0x4444...5555" },
          { word: "forgotten", author: "0x5555...6666" },
        ]
      }
    ];
    setStories(sampleStories);
  }, []);

  const handleCreateStory = (newStory) => {
    setStories(prev => [newStory, ...prev]);
  };

  const handleContribute = (storyId, word) => {
    setStories(prev => prev.map(story => {
      if (story.id === storyId) {
        const newContributions = [...(story.contributions || []), {
          word: word,
          author: "0x" + Math.random().toString(16).substr(2, 8) + "...xxxx"
        }];
        
        const newCurrentWords = story.currentWords + 1;
        const isComplete = newCurrentWords >= story.targetWords;
        
        // Generate full text if story is complete
        let fullText = story.fullText;
        if (isComplete && !fullText) {
          fullText = `${story.prompt} ${newContributions.map(c => c.word).join(' ')}.`;
        }
        
        return {
          ...story,
          currentWords: newCurrentWords,
          contributors: newContributions.length,
          contributions: newContributions,
          fullText: fullText,
          timeLeft: isComplete ? "Complete" : story.timeLeft
        };
      }
      return story;
    }));
  };

  const handleStoryCardClick = (story) => {
    setSelectedStory(story);
    if (story.currentWords >= story.targetWords) {
      setShowViewerModal(true);
    } else {
      setShowContributeModal(true);
    }
  };

  const activeStories = stories.filter(story => story.currentWords < story.targetWords);
  const completedStories = stories.filter(story => story.currentWords >= story.targetWords);

  const displayStories = activeTab === 'active' ? activeStories : completedStories;

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 pb-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold neon-text mb-4">
            Where Strangers Become Co-Authors
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Create stories together, one word at a time. Every contribution becomes a permanent NFT 
            in our collaborative digital folklore.
          </p>
          
          {isConnected && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateModal(true)}
              className="neon-border rounded-xl py-3 px-6 text-neon-blue font-semibold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300 floating-element"
            >
              <Plus className="w-5 h-5 inline mr-2" />
              Create New Story
            </motion.button>
          )}
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="cyber-card rounded-xl p-6 text-center">
            <TrendingUp className="w-8 h-8 text-neon-blue mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{stories.length}</div>
            <div className="text-sm text-gray-400">Total Stories</div>
          </div>
          <div className="cyber-card rounded-xl p-6 text-center">
            <Book className="w-8 h-8 text-neon-purple mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{completedStories.length}</div>
            <div className="text-sm text-gray-400">Completed</div>
          </div>
          <div className="cyber-card rounded-xl p-6 text-center">
            <Plus className="w-8 h-8 text-neon-orange mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">{activeStories.length}</div>
            <div className="text-sm text-gray-400">Active Stories</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex bg-cyber-light rounded-xl p-1">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'active'
                  ? 'bg-neon-blue text-cyber-dark'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Active Stories ({activeStories.length})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeTab === 'completed'
                  ? 'bg-neon-purple text-cyber-dark'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Completed ({completedStories.length})
            </button>
          </div>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayStories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              onContribute={() => handleStoryCardClick(story)}
              onView={() => handleStoryCardClick(story)}
            />
          ))}
        </div>

        {displayStories.length === 0 && (
          <div className="text-center py-12">
            <div className="cyber-card rounded-xl p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-white mb-2">
                {activeTab === 'active' ? 'No Active Stories' : 'No Completed Stories'}
              </h3>
              <p className="text-gray-400 mb-4">
                {activeTab === 'active' 
                  ? 'Be the first to create a collaborative story!'
                  : 'Complete some active stories to see them here.'
                }
              </p>
              {activeTab === 'active' && isConnected && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="neon-border rounded-lg py-2 px-4 text-neon-blue font-semibold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300"
                >
                  Create First Story
                </button>
              )}
            </div>
          </div>
        )}

        {!isConnected && (
          <div className="text-center py-12">
            <div className="cyber-card rounded-xl p-8 max-w-md mx-auto">
              <h3 className="text-xl font-semibold neon-text mb-2">Connect Your Wallet</h3>
              <p className="text-gray-400">
                Connect your wallet to create stories and contribute to collaborative narratives.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <CreateStoryModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateStory={handleCreateStory}
      />

      <ContributeModal
        isOpen={showContributeModal}
        onClose={() => setShowContributeModal(false)}
        story={selectedStory}
        onContribute={handleContribute}
      />

      <StoryViewer
        isOpen={showViewerModal}
        onClose={() => setShowViewerModal(false)}
        story={selectedStory}
      />
    </div>
  );
}

export default App;