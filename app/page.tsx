'use client';

import { useAccount } from 'wagmi';
import { WalletConnect } from '@/components/WalletConnect';
import { Dashboard } from '@/components/Dashboard';
import { Hero } from '@/components/Hero';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <main className="min-h-screen bg-gray-900">
      <nav className="border-b border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <h1 className="text-xl font-bold text-white">Abstract AI Financial Suite</h1>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {!isConnected ? <Hero /> : <Dashboard />}

      <footer className="border-t border-gray-800 bg-black mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; 2024 Abstract AI Financial Suite. Built on Abstract Testnet (Chain ID: 11124)</p>
            <p className="mt-2">
              <a 
                href="https://explorer.testnet.abs.xyz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-400"
              >
                View on Abstract Explorer
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
