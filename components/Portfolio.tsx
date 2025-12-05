'use client';

import { useAccount, useBalance } from 'wagmi';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';

export function Portfolio() {
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  const portfolioStats = {
    totalValue: '2.45 ETH',
    tradingProfit: '+0.32 ETH',
    desciRewards: '+0.18 ETH',
    change24h: '+5.2%',
  };

  const recentTransactions = [
    {
      id: '1',
      type: 'Trading Profit',
      amount: '+0.05 ETH',
      timestamp: '2 hours ago',
      status: 'confirmed',
    },
    {
      id: '2',
      type: 'DeSci Reward',
      amount: '+0.03 ETH',
      timestamp: '5 hours ago',
      status: 'confirmed',
    },
    {
      id: '3',
      type: 'Bot Allocation',
      amount: '-0.5 ETH',
      timestamp: '1 day ago',
      status: 'confirmed',
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">Portfolio Overview</h3>
        <p className="text-gray-400">Track your earnings and transactions</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Value"
          value={balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : portfolioStats.totalValue}
          change={portfolioStats.change24h}
          positive={true}
        />
        <StatCard
          label="Trading Profit"
          value={portfolioStats.tradingProfit}
          change="+12.4%"
          positive={true}
        />
        <StatCard
          label="DeSci Rewards"
          value={portfolioStats.desciRewards}
          change="+8.1%"
          positive={true}
        />
        <StatCard
          label="24h Change"
          value={portfolioStats.change24h}
          change="vs yesterday"
          positive={true}
        />
      </div>

      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h4 className="text-xl font-semibold text-white mb-4">Recent Transactions</h4>
        <div className="space-y-3">
          {recentTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  tx.amount.startsWith('+') ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  {tx.amount.startsWith('+') ? (
                    <ArrowUpIcon className="w-5 h-5 text-white" />
                  ) : (
                    <ArrowDownIcon className="w-5 h-5 text-white" />
                  )}
                </div>
                <div>
                  <p className="text-white font-semibold">{tx.type}</p>
                  <p className="text-gray-400 text-sm">{tx.timestamp}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  tx.amount.startsWith('+') ? 'text-green-500' : 'text-red-500'
                }`}>
                  {tx.amount}
                </p>
                <p className="text-gray-400 text-sm capitalize">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>

        {address && (
          <div className="mt-6 pt-6 border-t border-gray-700">
            <a
              href={`https://explorer.testnet.abs.xyz/address/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-400 text-sm"
            >
              View all transactions on Abstract Explorer →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ 
  label, 
  value, 
  change, 
  positive 
}: { 
  label: string; 
  value: string; 
  change: string; 
  positive: boolean;
}) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <p className="text-gray-400 text-sm mb-2">{label}</p>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className={`text-sm ${positive ? 'text-green-500' : 'text-red-500'}`}>
        {change}
      </p>
    </div>
  );
}
