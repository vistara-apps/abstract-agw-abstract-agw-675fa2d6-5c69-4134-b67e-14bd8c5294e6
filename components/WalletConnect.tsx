'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { ArrowRightOnRectangleIcon, WalletIcon } from '@heroicons/react/24/outline';

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-4">
        <div className="hidden md:flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
          <WalletIcon className="w-5 h-5 text-green-500" />
          <span className="text-white text-sm font-mono">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        </div>
        <button
          onClick={() => disconnect()}
          className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          <span>Disconnect</span>
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      disabled={isPending}
      className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
    >
      <WalletIcon className="w-5 h-5" />
      <span className="font-semibold">
        {isPending ? 'Connecting...' : 'Connect Abstract Wallet'}
      </span>
    </button>
  );
}
