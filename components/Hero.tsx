'use client';

import { 
  CpuChipIcon, 
  BeakerIcon, 
  DevicePhoneMobileIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline';

export function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-white mb-6">
          Automated AI Financial Tools
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Empower your passive income with AI-driven trading strategies and decentralized science contributions on Abstract Testnet
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <FeatureCard
          icon={<CpuChipIcon className="w-8 h-8 text-green-500" />}
          title="AI Cycle Trading"
          description="Autonomous cryptocurrency trading with expert-level strategies and 24/7 market monitoring"
        />
        <FeatureCard
          icon={<BeakerIcon className="w-8 h-8 text-blue-500" />}
          title="DeSci Integration"
          description="Contribute computing resources to scientific research and earn rewards"
        />
        <FeatureCard
          icon={<DevicePhoneMobileIcon className="w-8 h-8 text-blue-500" />}
          title="One-Tap Access"
          description="Unified mobile and web interface for effortless portfolio management"
        />
        <FeatureCard
          icon={<ShieldCheckIcon className="w-8 h-8 text-green-500" />}
          title="AGW Security"
          description="Gasless transactions with native account abstraction and social login"
        />
      </div>

      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-4">Get Started in Seconds</h3>
        <p className="text-gray-400 mb-6">
          Connect your Abstract Global Wallet to access AI trading bots, DeSci projects, and start earning passive income today.
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2 text-green-500">
            <ShieldCheckIcon className="w-5 h-5" />
            <span className="text-sm">No seed phrases required</span>
          </div>
          <div className="flex items-center space-x-2 text-green-500">
            <ShieldCheckIcon className="w-5 h-5" />
            <span className="text-sm">Gasless transactions</span>
          </div>
          <div className="flex items-center space-x-2 text-green-500">
            <ShieldCheckIcon className="w-5 h-5" />
            <span className="text-sm">Social login support</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-colors">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}
