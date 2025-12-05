'use client';

import { useState } from 'react';
import { TradingBots } from './TradingBots';
import { DeSciProjects } from './DeSciProjects';
import { Portfolio } from './Portfolio';
import { 
  ChartBarIcon, 
  BeakerIcon, 
  WalletIcon 
} from '@heroicons/react/24/outline';

type Tab = 'trading' | 'desci' | 'portfolio';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('trading');

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Dashboard</h2>
        <p className="text-gray-400">Manage your AI trading bots, DeSci contributions, and portfolio</p>
      </div>

      <div className="flex space-x-2 mb-8 border-b border-gray-800">
        <TabButton
          active={activeTab === 'trading'}
          onClick={() => setActiveTab('trading')}
          icon={<ChartBarIcon className="w-5 h-5" />}
          label="AI Trading"
        />
        <TabButton
          active={activeTab === 'desci'}
          onClick={() => setActiveTab('desci')}
          icon={<BeakerIcon className="w-5 h-5" />}
          label="DeSci Projects"
        />
        <TabButton
          active={activeTab === 'portfolio'}
          onClick={() => setActiveTab('portfolio')}
          icon={<WalletIcon className="w-5 h-5" />}
          label="Portfolio"
        />
      </div>

      <div className="min-h-96">
        {activeTab === 'trading' && <TradingBots />}
        {activeTab === 'desci' && <DeSciProjects />}
        {activeTab === 'portfolio' && <Portfolio />}
      </div>
    </div>
  );
}

function TabButton({ 
  active, 
  onClick, 
  icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-6 py-3 font-semibold transition-colors border-b-2 ${
        active
          ? 'text-green-500 border-green-500'
          : 'text-gray-400 border-transparent hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
