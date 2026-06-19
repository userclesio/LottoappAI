import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { generateNumbers } from '../utils/lottery';
import type { GameType, DrawDate } from '../types';

const MESSAGES = [
  'Connecting to secure database...',
  'Analyzing 1,603 historical draws since 2004...',
  'Identifying frequency patterns...',
  'Calculating hot and cold numbers...',
  'Running predictive model...',
  'Generating optimized combinations...',
  'Validating results...',
  'Complete!',
];

const MESSAGE_THRESHOLDS = [0, 15, 30, 45, 60, 75, 90, 100];

export function AILoadingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { game: GameType; drawDate: DrawDate } | null;

  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!state?.game) {
      navigate('/');
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1;

        const mIdx = MESSAGE_THRESHOLDS.findLastIndex((t) => next >= t);
        if (mIdx >= 0) setMessageIndex(mIdx);

        if (next >= 100 && !doneRef.current) {
          doneRef.current = true;
          clearInterval(interval);
          const games = generateNumbers(state.game);
          setTimeout(() => {
            navigate('/results', { state: { game: state.game, drawDate: state.drawDate, generatedGames: games } });
          }, 400);
        }

        return Math.min(next, 100);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [navigate, state]);

  if (!state?.game) return null;

  const { drawDate } = state;
  const completedMessages = MESSAGES.slice(0, Math.max(messageIndex, 0));

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-[#f0f2f5]">
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="bg-white rounded-2xl shadow-md p-6 w-full text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-4 py-1.5 mb-5">
            <div className="w-4 h-4 border-2 border-[#f5a623] border-t-transparent rounded-full animate-spin" />
            <span className="text-[#f5a623] font-bold text-xs tracking-wide">AI PROCESSING</span>
          </div>

          <h2 className="text-xl font-extrabold text-gray-900 mb-1">
            Generating Numbers for {drawDate?.label ?? ''}
          </h2>
          <p className="text-gray-400 text-sm mb-6">Draw on {drawDate?.dateString ?? ''}</p>

          {/* Circular spinner */}
          <div className="relative w-28 h-28 mx-auto mb-5">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 112 112">
              <circle cx="56" cy="56" r="48" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="56"
                cy="56"
                r="48"
                fill="none"
                stroke="#f5a623"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 48}`}
                strokeDashoffset={`${2 * Math.PI * 48 * (1 - progress / 100)}`}
                style={{ transition: 'stroke-dashoffset 0.05s linear' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-[#f5a623] border-t-transparent rounded-full animate-spin" />
            </div>
          </div>

          <p className="text-4xl font-black text-[#f5a623] mb-3">{progress}%</p>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
            <div
              className="bg-[#1a3a8c] h-2.5 rounded-full"
              style={{ width: `${progress}%`, transition: 'width 0.05s linear' }}
            />
          </div>

          {/* Status messages */}
          <div className="flex flex-col gap-2">
            {completedMessages.map((msg, i) => (
              <div key={i} className="bg-green-50 border border-green-100 rounded-lg px-3 py-2 flex items-center gap-2">
                <span className="text-green-500 text-sm">✓</span>
                <span className="text-gray-600 text-sm text-left">{msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
