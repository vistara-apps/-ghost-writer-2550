import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Feather, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="cyber-card sticky top-0 z-50 p-4 mb-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Feather className="w-8 h-8 text-neon-blue animate-pulse-glow" />
            <Sparkles className="w-4 h-4 text-neon-orange absolute -top-1 -right-1 animate-float" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold neon-text">Ghost Writer</h1>
            <p className="text-xs sm:text-sm text-gray-400">Collaborative Storytelling</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm text-gray-400 text-center">
            <p>Create stories together</p>
            <p className="text-neon-blue">One word at a time</p>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}