import React from 'react';
import { Calendar, Clock, Save, RotateCcw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { format } from 'date-fns';

export const Header: React.FC = () => {
  const { currentDate, saveGame, resetGame } = useGameStore();

  return (
    <div className="h-16 bg-dark-card border-b border-dark-border px-6 flex items-center justify-between">
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Calendar size={18} className="text-blue-400" />
          <span className="text-white font-medium">{format(currentDate, 'MMM dd, yyyy')}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock size={18} className="text-purple-400" />
          <span className="text-gray-400 text-sm">Day {Math.floor((currentDate.getTime() - new Date(2024, 0, 1).getTime()) / (1000 * 60 * 60 * 24))}</span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button
          onClick={saveGame}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
        >
          <Save size={18} />
          <span>Save</span>
        </button>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to reset the game?')) {
              resetGame();
            }
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
        >
          <RotateCcw size={18} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
