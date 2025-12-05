'use client';

import { useState } from 'react';
import { PlusIcon, PlayIcon, PauseIcon } from '@heroicons/react/24/outline';
import { CreateBotModal } from './CreateBotModal';

interface TradingBot {
  id: string;
  name: string;
  strategy: string;
  status: 'active' | 'inactive';
  allocation: string;
  performance: string;
  trades: number;
}

export function TradingBots() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [bots, setBots] = useState<TradingBot[]>([
    {
      id: '1',
      name: 'Momentum Trader',
      strategy: 'Trend Following',
      status: 'active',
      allocation: '1.5 ETH',
      performance: '+12.4%',
      trades: 47,
    },
    {
      id: '2',
      name: 'Arbitrage Bot',
      strategy: 'Cross-Exchange',
      status: 'inactive',
      allocation: '0.8 ETH',
      performance: '+8.2%',
      trades: 23,
    },
  ]);

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => 
      bot.id === id 
        ? { ...bot, status: bot.status === 'active' ? 'inactive' : 'active' }
        : bot
    ));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-white">AI Trading Bots</h3>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          <span>Create Bot</span>
        </button>
      </div>

      <div className="grid gap-4">
        {bots.map((bot) => (
          <div
            key={bot.id}
            className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-xl font-semibold text-white mb-1">{bot.name}</h4>
                <p className="text-gray-400 text-sm">{bot.strategy}</p>
              </div>
              <button
                onClick={() => toggleBotStatus(bot.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  bot.status === 'active'
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {bot.status === 'active' ? (
                  <>
                    <PauseIcon className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <PlayIcon className="w-4 h-4" />
                    <span>Activate</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">Status</p>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    bot.status === 'active' ? 'bg-green-500' : 'bg-gray-500'
                  }`} />
                  <span className="text-white capitalize">{bot.status}</span>
                </div>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Allocation</p>
                <p className="text-white font-semibold">{bot.allocation}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Performance</p>
                <p className="text-green-500 font-semibold">{bot.performance}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Total Trades</p>
                <p className="text-white font-semibold">{bot.trades}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {bots.length === 0 && (
        <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-gray-400 mb-4">No trading bots created yet</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            Create Your First Bot
          </button>
        </div>
      )}

      {showCreateModal && (
        <CreateBotModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}
