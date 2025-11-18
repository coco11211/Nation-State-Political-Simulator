import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Political } from './components/Political';
import { Trade } from './components/Trade';
import { Nations } from './components/Nations';
import { useGameStore } from './store/gameStore';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const { simulateDay, isPaused, gameSpeed, loadGame } = useGameStore();

  // Load saved game on mount
  useEffect(() => {
    const savedGame = localStorage.getItem('nation-state-sim-save');
    if (savedGame) {
      try {
        const parsedGame = JSON.parse(savedGame);
        // Convert date strings back to Date objects
        parsedGame.currentDate = new Date(parsedGame.currentDate);
        Object.values(parsedGame.nations).forEach((nation: any) => {
          if (nation.nextElectionDate) {
            nation.nextElectionDate = new Date(nation.nextElectionDate);
          }
          nation.recentEvents.forEach((event: any) => {
            event.timestamp = new Date(event.timestamp);
          });
        });
        parsedGame.globalEvents.forEach((event: any) => {
          event.timestamp = new Date(event.timestamp);
        });
        loadGame(parsedGame);
      } catch (error) {
        console.error('Failed to load saved game:', error);
      }
    }
  }, []);

  // Game simulation loop
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      simulateDay();
    }, 1000 / gameSpeed); // Adjust based on game speed

    return () => clearInterval(interval);
  }, [isPaused, gameSpeed, simulateDay]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      useGameStore.getState().saveGame();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'political':
        return <Political />;
      case 'trade':
        return <Trade />;
      case 'nations':
        return <Nations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-dark-bg text-white">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-hidden">{renderView()}</main>
      </div>
    </div>
  );
}

export default App;
