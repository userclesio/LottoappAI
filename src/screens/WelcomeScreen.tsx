import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function WelcomeScreen() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in after mount
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleAccess() {
    localStorage.setItem('safrica_welcomed', '1');
    navigate('/login');
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-[#0a0f1e] relative overflow-hidden">

      {/* Decorative background circles */}
      <div className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full bg-blue-900 opacity-30" />
      <div className="absolute bottom-[-60px] left-[-60px] w-52 h-52 rounded-full bg-green-900 opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-950 opacity-40" />

      {/* Content */}
      <div
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease' }}
      >
        {/* Logo */}
        <div className="mb-8">
          <div className="text-4xl font-extrabold tracking-tight">
            <span className="text-green-400">SAFRICA</span>
          </div>
          <div className="text-4xl font-extrabold tracking-tight -mt-1">
            <span className="text-blue-400">LOTTO </span>
            <span className="text-red-400">AI</span>
          </div>
        </div>

        {/* Robot icon with glow */}
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full bg-[#f5a623] opacity-20 blur-2xl scale-150" />
          <div className="relative text-7xl">🤖</div>
        </div>

        {/* Main message */}
        <div className="mb-3">
          <h1 className="text-white text-3xl font-extrabold leading-tight">
            Congratulations on<br />accessing
          </h1>
          <h1 className="text-[#f5a623] text-3xl font-extrabold leading-tight">
            LOTTO AI!
          </h1>
        </div>

        <p className="text-gray-400 text-sm mb-10 max-w-xs leading-relaxed">
          You now have access to South Africa's most advanced lottery number analysis platform, powered by AI and 20+ years of draw data.
        </p>

        {/* Stars decoration */}
        <div className="flex gap-2 mb-10">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-[#f5a623] text-xl">★</span>
          ))}
        </div>

        {/* CTA button */}
        <button
          onClick={handleAccess}
          className="w-full max-w-xs bg-[#f5a623] text-white font-extrabold py-4 rounded-2xl text-base tracking-widest hover:bg-yellow-400 active:scale-95 transition-all shadow-lg"
          style={{ boxShadow: '0 0 24px rgba(245,166,35,0.4)' }}
        >
          ACCESS →
        </button>

        <p className="text-gray-600 text-xs mt-6">
          18+ only · For entertainment purposes · Not affiliated with official lottery operators
        </p>
      </div>
    </div>
  );
}
