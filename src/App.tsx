import { GameProvider } from './context/GameContext';
import { FarmGrid } from './features/Farm/FarmGrid';
import { ActionBar } from './features/Controls/ActionBar';
import { StatsPanel } from './features/Dashboard/StatsPanel';

function App() {
  return (
    <GameProvider>
      <div className="app-container">
        <StatsPanel />

        <main className="game-area">
          <h1 className="title">Neon Farm</h1>
          <FarmGrid />
        </main>

        <ActionBar />
      </div>
    </GameProvider>
  );
}

export default App;
