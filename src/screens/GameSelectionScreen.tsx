import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { GameCard } from '../components/GameCard';
import type { GameType } from '../types';

export function GameSelectionScreen() {
  const navigate = useNavigate();

  function goAI(game: GameType) {
    navigate('/draw-dates', { state: { game, mode: 'ai' } });
  }

  function goManual(game: GameType) {
    navigate('/manual', { state: { game } });
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto">
      <Header />

      {/* Watermark background numbers */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-5 select-none">
        {['03', '17', '42', '28', '09', '35', '51', '14', '46', '22', '07', '38'].map((n, i) => (
          <span
            key={i}
            className="absolute text-6xl font-black text-gray-600"
            style={{
              left: `${(i % 4) * 28 + Math.random() * 10}%`,
              top: `${Math.floor(i / 4) * 33 + 5}%`,
            }}
          >
            {n}
          </span>
        ))}
      </div>

      <div className="relative z-10 flex-1 px-4 py-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">
            Which game would you like to analyze?
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Choose between PowerBall or South Africa Lotto
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <GameCard type="powerball" onSelectAI={() => goAI('powerball')} onSelectManual={() => goManual('powerball')} />
          <GameCard type="lotto" onSelectAI={() => goAI('lotto')} onSelectManual={() => goManual('lotto')} />
        </div>
      </div>
    </div>
  );
}
