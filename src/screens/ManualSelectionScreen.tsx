import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { NumberBall } from '../components/NumberBall';
import type { GameType } from '../types';

export function ManualSelectionScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { game: GameType } | null;

  const [selected, setSelected] = useState<number[]>([]);
  const [bonusSelected, setBonusSelected] = useState<number | null>(null);

  useEffect(() => {
    if (!state?.game) navigate('/');
  }, [state, navigate]);

  if (!state?.game) return null;

  const { game } = state;
  const isPowerball = game === 'powerball';
  const mainCount = isPowerball ? 5 : 6;
  const mainMax = isPowerball ? 50 : 52;
  const gameLabel = isPowerball ? 'PowerBall' : 'SA Lotto';

  function toggleMain(n: number) {
    setSelected((prev) => {
      if (prev.includes(n)) return prev.filter((x) => x !== n);
      if (prev.length >= mainCount) return prev;
      return [...prev, n].sort((a, b) => a - b);
    });
  }

  function toggleBonus(n: number) {
    setBonusSelected((prev) => (prev === n ? null : n));
  }

  const canConfirm = selected.length === mainCount && (!isPowerball || bonusSelected != null);

  function confirm() {
    navigate('/manual-results', {
      state: { game, mainNumbers: selected, bonusNumber: bonusSelected },
    });
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto">
      <Header subtitle={gameLabel} />

      <div className="flex-1 px-4 py-5">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 text-sm mb-4 hover:text-gray-900"
        >
          ← Back
        </button>

        <div className="text-center mb-5">
          <h1 className="text-xl font-extrabold text-gray-900">✨ Manual Selection</h1>
          <p className="text-gray-500 text-sm mt-1">
            Choose {mainCount} numbers from 1 to {mainMax}
            {isPowerball ? ' — plus 1 PowerBall from 1 to 20' : ''}
            {' '}— this is your manual prediction without AI support
          </p>
          <div className="mt-3 bg-amber-50 border border-amber-100 rounded-xl p-3 text-xs text-gray-600">
            💭 Trust your gut feeling? Pick the numbers you think are most likely. We'll compare them with our AI analysis later.
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-4 mb-4">
          <h3 className="font-bold text-gray-800 mb-1">
            Main Numbers ({selected.length}/{mainCount})
          </h3>
          <p className="text-gray-400 text-xs mb-3">Choose {mainCount} numbers from 1 to {mainMax}</p>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: mainMax }, (_, i) => i + 1).map((n) => (
              <NumberBall
                key={n}
                number={n}
                variant={selected.includes(n) ? 'selected' : 'unselected'}
                size="sm"
                onClick={() => toggleMain(n)}
              />
            ))}
          </div>
        </div>

        {isPowerball && (
          <div className="bg-white rounded-2xl shadow-md p-4 mb-4">
            <h3 className="font-bold text-gray-800 mb-1">
              PowerBall ({bonusSelected != null ? '1/1' : '0/1'})
            </h3>
            <p className="text-gray-400 text-xs mb-3">Choose 1 PowerBall from 1 to 20</p>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                <NumberBall
                  key={n}
                  number={n}
                  variant={bonusSelected === n ? 'powerball' : 'unselected'}
                  size="sm"
                  onClick={() => toggleBonus(n)}
                />
              ))}
            </div>
          </div>
        )}

        <button
          onClick={confirm}
          disabled={!canConfirm}
          className={`w-full font-bold py-3.5 rounded-xl text-sm tracking-wide transition-all ${
            canConfirm
              ? 'bg-[#1a3a8c] text-white hover:bg-blue-900 active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          CONFIRM NUMBERS →
        </button>
      </div>
    </div>
  );
}
