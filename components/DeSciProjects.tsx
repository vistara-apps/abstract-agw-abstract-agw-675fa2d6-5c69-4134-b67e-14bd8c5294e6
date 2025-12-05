'use client';

import { useState } from 'react';
import { BeakerIcon, CpuChipIcon, CircleStackIcon } from '@heroicons/react/24/outline';

interface DeSciProject {
  id: string;
  name: string;
  description: string;
  type: 'compute' | 'data';
  reward: string;
  participants: number;
  progress: number;
}

export function DeSciProjects() {
  const [projects] = useState<DeSciProject[]>([
    {
      id: '1',
      name: 'Protein Folding Research',
      description: 'Contribute computing power to advance protein structure prediction',
      type: 'compute',
      reward: '0.05 ETH/hour',
      participants: 1247,
      progress: 67,
    },
    {
      id: '2',
      name: 'Climate Data Analysis',
      description: 'Share environmental data to improve climate change models',
      type: 'data',
      reward: '0.1 ETH/GB',
      participants: 892,
      progress: 43,
    },
    {
      id: '3',
      name: 'AI Model Training',
      description: 'Provide compute resources for training next-gen AI models',
      type: 'compute',
      reward: '0.08 ETH/hour',
      participants: 2156,
      progress: 89,
    },
  ]);

  const [contributions, setContributions] = useState<string[]>([]);

  const handleContribute = (projectId: string) => {
    if (contributions.includes(projectId)) {
      setContributions(contributions.filter(id => id !== projectId));
    } else {
      setContributions([...contributions, projectId]);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">DeSci Projects</h3>
        <p className="text-gray-400">Contribute to scientific research and earn rewards</p>
      </div>

      <div className="grid gap-4">
        {projects.map((project) => {
          const isContributing = contributions.includes(project.id);
          
          return (
            <div
              key={project.id}
              className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    {project.type === 'compute' ? (
                      <CpuChipIcon className="w-6 h-6 text-white" />
                    ) : (
                      <CircleStackIcon className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-1">{project.name}</h4>
                    <p className="text-gray-400 text-sm">{project.description}</p>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Project Progress</span>
                  <span className="text-white">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Type</p>
                  <p className="text-white capitalize">{project.type}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Reward</p>
                  <p className="text-green-500 font-semibold">{project.reward}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Participants</p>
                  <p className="text-white">{project.participants.toLocaleString()}</p>
                </div>
              </div>

              <button
                onClick={() => handleContribute(project.id)}
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  isContributing
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {isContributing ? 'Stop Contributing' : 'Start Contributing'}
              </button>
            </div>
          );
        })}
      </div>

      {contributions.length > 0 && (
        <div className="mt-6 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <BeakerIcon className="w-5 h-5 text-green-500" />
            <p className="text-green-500 font-semibold">
              You are contributing to {contributions.length} project{contributions.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
