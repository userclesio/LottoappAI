import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { NumberBall } from '../components/NumberBall';
import { getConfidenceColor } from '../utils/lottery';
import type { GameType, DrawDate, GeneratedGame } from '../types';

export function AIResultsScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { game: GameType; drawDate: DrawDate; generatedGames: GeneratedGame[] } | null;

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!state?.generatedGames) navigate('/');
  }, [state, navigate]);

  if (!state?.generatedGames) return null;

  const { game, drawDate, generatedGames } = state;
  const gameLabel = game === 'powerball' ? 'PowerBall' : 'SA Lotto';

  function copyGame(g: GeneratedGame, idx: number) {
    const text = g.bonusNumber
      ? `${g.mainNumbers.join(', ')} | PB: ${g.bonusNumber}`
      : g.mainNumbers.join(', ');
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1500);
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

        {/* Success banner */}
        <div className="bg-green-500 text-white text-center py-2 px-4 rounded-xl font-semibold text-sm mb-4 flex items-center justify-center gap-2">
          <span>✦</span> NUMBERS SUCCESSFULLY GENERATED
        </div>

        <div className="text-center mb-5">
          <div className="text-3xl mb-2">🤖</div>
          <h1 className="text-xl font-extrabold text-gray-900">SAFRICA LOTTO AI Recommendation</h1>
          <p className="text-gray-400 text-sm mt-1">
            {drawDate.label} - {drawDate.dateString}
          </p>
          <p className="text-gray-500 text-xs mt-1">
            These numbers were selected by our algorithm based on 20+ years of lottery data.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {generatedGames.map((g, idx) => (
            <div key={g.gameNumber} className="bg-white rounded-2xl shadow-md p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🎲</span>
                  <span className="font-bold text-gray-700 text-sm tracking-wide">GAME {g.gameNumber}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <span className="text-2xl font-black text-gray-900">{g.confidenceScore.toFixed(1)}</span>
                    <span className={`block text-xs font-bold ${getConfidenceColor(g.confidenceLabel)}`}>
                      {g.confidenceLabel}
                    </span>
                  </div>
                  <button
                    onClick={() => copyGame(g, idx)}
                    title="Copy numbers"
                    className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
                  >
                    {copiedIndex === idx ? '✓' : '⧉'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 items-center justify-center">
                {g.mainNumbers.map((n) => (
                  <NumberBall key={n} number={n} variant="main" size="md" />
                ))}
                {g.bonusNumber != null && (
                  <>
                    <span className="text-gray-400 font-bold">+</span>
                    <NumberBall number={g.bonusNumber} variant="powerball" size="md" />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full mt-5 border-2 border-[#1a3a8c] text-[#1a3a8c] font-bold py-3 rounded-xl text-sm tracking-wide hover:bg-blue-50 active:scale-95 transition-all"
        >
          ← NEW ANALYSIS
        </button>
      </div>
    </div>
  );
}
