import type { GameType } from '../types';

interface GameCardProps {
  type: GameType;
  onSelectAI: () => void;
  onSelectManual: () => void;
}

const config = {
  powerball: {
    icon: '🎰',
    title: 'PowerBall',
    tagline: "South Africa's biggest jackpot game with multi-million Rand prizes",
    stats: [
      'Choose 5 numbers from 1 to 50',
      'Choose 1 PowerBall from 1 to 20',
      'Draws: Tuesday and Friday at 21:00 SAST',
      'Winning odds: 1 in 42 million',
    ],
    advantage: 'Our algorithm analyzes 500+ previous PowerBall draws and identifies number patterns with 23% higher accuracy',
    starColor: 'bg-[#f5a623]',
    aiLabel: 'ANALYZE POWERBALL →',
    manualLabel: 'MANUAL SELECTION →',
  },
  lotto: {
    icon: '🎲',
    title: 'South Africa Lotto',
    tagline: "South Africa's classic lottery with regular multi-million Rand jackpots",
    stats: [
      'Choose 6 numbers from 1 to 52',
      'Draws: Wednesday and Saturday at 21:00 SAST',
      'Winning odds: 1 in 20 million',
    ],
    advantage: 'Specialized in South African lottery data, detects seasonal patterns and trends',
    starColor: 'bg-[#1a3a8c]',
    aiLabel: 'ANALYZE SA LOTTO →',
    manualLabel: 'MANUAL SELECTION →',
  },
};

export function GameCard({ type, onSelectAI, onSelectManual }: GameCardProps) {
  const c = config[type];
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4">
      <div className="flex justify-center">
        <div className={`${c.starColor} w-16 h-16 rounded-full flex items-center justify-center`}>
          <span className="text-white text-2xl">★</span>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-900">
          {c.icon} {c.title}
        </h2>
        <p className="text-gray-500 text-sm mt-1">{c.tagline}</p>
      </div>

      <div>
        <p className="font-semibold text-gray-700 text-sm mb-1">📊 Statistics:</p>
        <ul className="text-sm text-gray-600 space-y-0.5">
          {c.stats.map((s) => (
            <li key={s}>• {s}</li>
          ))}
        </ul>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
        <p className="text-[#f5a623] font-bold text-xs mb-1">💡 SAFRICA LOTTO AI Advantage:</p>
        <p className="text-gray-600 text-xs">{c.advantage}</p>
      </div>

      <button
        onClick={onSelectAI}
        className="w-full bg-[#1a3a8c] text-white font-bold py-3.5 rounded-xl text-sm tracking-wide hover:bg-blue-900 active:scale-95 transition-all"
      >
        {c.aiLabel}
      </button>

      <button
        onClick={onSelectManual}
        className="w-full border-2 border-[#1a3a8c] text-[#1a3a8c] font-bold py-3 rounded-xl text-sm tracking-wide hover:bg-blue-50 active:scale-95 transition-all"
      >
        {c.manualLabel}
      </button>
    </div>
  );
}
