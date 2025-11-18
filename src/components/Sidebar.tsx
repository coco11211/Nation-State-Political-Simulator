import React from 'react';
import { Globe, TrendingUp, Users, Building2, PlayCircle, PauseCircle } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const { isPaused, togglePause, gameSpeed, setGameSpeed } = useGameStore();

  const menuItems = [
    { id: 'dashboard', icon: Globe, label: 'Dashboard' },
    { id: 'political', icon: Users, label: 'Political' },
    { id: 'trade', icon: TrendingUp, label: 'Trade' },
    { id: 'nations', icon: Building2, label: 'Nations' },
  ];

  return (
    <div className="w-64 bg-dark-card border-r border-dark-border h-screen flex flex-col">
      <div className="p-6 border-b border-dark-border">
        <h1 className="text-2xl font-bold text-white mb-1">Nation-State</h1>
        <p className="text-sm text-gray-400">Political Simulator</p>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                activeView === item.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:bg-dark-border hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-dark-border space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Game Speed</span>
          <div className="flex space-x-1">
            {[1, 2, 5, 10].map((speed) => (
              <button
                key={speed}
                onClick={() => setGameSpeed(speed)}
                className={`px-2 py-1 text-xs rounded ${
                  gameSpeed === speed ? 'bg-blue-600 text-white' : 'bg-dark-border text-gray-400'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={togglePause}
          className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
            isPaused
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-yellow-600 hover:bg-yellow-700 text-white'
          }`}
        >
          {isPaused ? <PlayCircle size={20} /> : <PauseCircle size={20} />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>
    </div>
  );
};
