import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { getUpcomingDrawDates, groupDrawDatesByWeek, getCurrentWeekKey } from '../utils/lottery';
import type { GameType, DrawDate } from '../types';

export function DrawDateScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { game: GameType } | null;

  useEffect(() => {
    if (!state?.game) navigate('/');
  }, [state, navigate]);

  if (!state?.game) return null;

  const { game } = state;
  const allDates = getUpcomingDrawDates(game);
  const allWeeks = groupDrawDatesByWeek(allDates);
  const currentKey = getCurrentWeekKey();
  const gameLabel = game === 'powerball' ? 'PowerBall' : 'SA Lotto';

  // Always show at least the week of the next upcoming draw (never empty)
  const firstDrawWeekKey = allWeeks.length > 0 ? allWeeks[0].weekKey : currentKey;
  const effectiveKey = currentKey >= firstDrawWeekKey ? currentKey : firstDrawWeekKey;

  const visibleWeeks = allWeeks.filter((w) => w.weekKey <= effectiveKey);
  const lockedWeeks = allWeeks.filter((w) => w.weekKey > effectiveKey);

  // Next unlock date = Monday of the next locked week
  const nextUnlockLabel = lockedWeeks.length > 0 ? lockedWeeks[0].label.replace('Week of ', '') : null;

  function selectDate(drawDate: DrawDate) {
    navigate('/loading', { state: { game, drawDate } });
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto">
      <Header subtitle={gameLabel} />

      <div className="flex-1 px-4 py-5">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 text-sm mb-5 hover:text-gray-900"
        >
          ← Back to Lottery Selection
        </button>

        <div className="text-center mb-5">
          <p className="text-[#f5a623] font-semibold text-sm mb-1">🗓️ Choose the Draw Day</p>
          <h1 className="text-2xl font-extrabold text-gray-900">Select the Draw Date</h1>
          <p className="text-gray-400 text-xs mt-1">
            {visibleWeeks.reduce((acc, w) => acc + w.dates.length, 0)} draws available this week
          </p>
        </div>

        {/* Visible weeks */}
        <div className="flex flex-col gap-6">
          {visibleWeeks.map((week, wi) => (
            <div key={week.weekKey}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  {week.label}
                </span>
                {wi === visibleWeeks.length - 1 && (
                  <span className="bg-[#f5a623] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    THIS WEEK
                  </span>
                )}
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {week.dates.map((d) => (
                  <button
                    key={d.isoDate}
                    onClick={() => selectDate(d)}
                    className="bg-white rounded-2xl shadow-sm p-4 text-center flex flex-col items-center gap-2 border-2 border-transparent hover:border-[#1a3a8c] active:scale-95 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                      <span className="text-lg">📅</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{d.label}</p>
                      <p className="text-gray-400 text-xs">{d.dateString}</p>
                    </div>
                    {d.tag === 'NEXT DRAW' && (
                      <span className="bg-[#1a3a8c] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        NEXT DRAW
                      </span>
                    )}
                    <span className="w-full bg-[#1a3a8c] text-white font-bold py-2 rounded-xl text-xs tracking-wide">
                      SELECT →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Next unlock banner */}
        {lockedWeeks.length > 0 && (
          <div className="mt-6 bg-gray-100 border border-gray-200 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
              <span className="text-xl">🔒</span>
            </div>
            <div>
              <p className="font-bold text-gray-600 text-sm">Next week locked</p>
              <p className="text-gray-400 text-xs">
                {lockedWeeks.length} more week{lockedWeeks.length > 1 ? 's' : ''} unlock automatically ·{' '}
                Next opens {nextUnlockLabel}
              </p>
            </div>
          </div>
        )}

        <div className="h-6" />
      </div>
    </div>
  );
}
