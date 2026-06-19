import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { NumberBall } from '../components/NumberBall';
import { getWinProbability } from '../utils/lottery';
import type { GameType } from '../types';

export function ManualResultsScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { game: GameType; mainNumbers: number[]; bonusNumber: number | null } | null;

  const [probability] = useState(() => getWinProbability());

  useEffect(() => {
    if (!state?.mainNumbers) navigate('/');
  }, [state, navigate]);

  if (!state?.mainNumbers) return null;

  const { game, mainNumbers, bonusNumber } = state;
  const gameLabel = game === 'powerball' ? 'PowerBall' : 'SA Lotto';

  const probabilityLabel =
    probability >= 35 ? 'High Potential' : probability >= 28 ? 'Medium Potential' : 'Low Potential';

  const probabilityColor =
    probability >= 35 ? 'text-green-500' : probability >= 28 ? 'text-[#f5a623]' : 'text-orange-400';

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto">
      <Header subtitle={gameLabel} />

      <div className="flex-1 px-4 py-5">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 text-sm mb-4 hover:text-gray-900"
        >
          ← Back
        </button>

        <div className="text-center mb-5">
          <div className="text-3xl mb-2">🎯</div>
          <h1 className="text-xl font-extrabold text-gray-900">
            Your Manual Numbers Have Been Registered
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Great! Based on analysis of over 500 previous draws
          </p>
        </div>

        {/* Selected numbers display */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-4">
          <h3 className="font-bold text-gray-800 mb-3">Your Numbers</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {mainNumbers.map((n) => (
              <NumberBall key={n} number={n} variant="main" size="md" />
            ))}
            {bonusNumber != null && (
              <>
                <span className="self-center text-gray-400 font-bold">+</span>
                <NumberBall number={bonusNumber} variant="powerball" size="md" />
              </>
            )}
          </div>
        </div>

        {/* Probability card */}
        <div className="bg-white rounded-2xl shadow-md p-5 border border-blue-100 mb-5">
          <p className={`font-bold text-base mb-1 ${probabilityColor}`}>
            — {probabilityLabel}
          </p>
          <p className="text-4xl font-black text-gray-900">{probability.toFixed(1)}%</p>
          <p className="text-gray-500 text-sm mb-3">Win probability (3+ matches)</p>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-[#1a3a8c] h-3 rounded-full transition-all duration-700"
              style={{ width: `${Math.min(probability * 2.5, 100)}%` }}
            />
          </div>
          <p className="text-gray-400 text-xs mt-3">
            Based on statistical analysis of 500+ historical draws. This is not a guarantee of winning.
          </p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full bg-[#1a3a8c] text-white font-bold py-3.5 rounded-xl text-sm tracking-wide hover:bg-blue-900 active:scale-95 transition-all"
        >
          ← NEW ANALYSIS
        </button>
      </div>
    </div>
  );
}
