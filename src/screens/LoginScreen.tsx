import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Enter your email.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('safrica_auth', JSON.stringify({ email: email.trim(), ts: Date.now() }));
      setLoading(false);
      navigate('/');
    }, 700);
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-[#f0f2f5]">
      {/* Header */}
      <header className="bg-[#0a0f1e] px-4 py-4 text-center">
        <div className="flex flex-col items-center leading-tight">
          <span className="text-green-400 font-extrabold text-2xl tracking-tight">SAFRICA</span>
          <div className="-mt-1">
            <span className="text-blue-400 font-extrabold text-2xl tracking-tight">LOTTO </span>
            <span className="text-red-400 font-extrabold text-2xl tracking-tight">AI</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col justify-center px-6 py-8">
        {/* Robot icon */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🤖</div>
          <h1 className="text-2xl font-extrabold text-gray-900">Welcome back!</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to access your AI predictions</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1a3a8c] transition-colors"
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm outline-none focus:border-[#1a3a8c] transition-colors"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-2.5">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full font-bold py-3.5 rounded-xl text-sm tracking-wide transition-all ${
              loading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[#1a3a8c] text-white hover:bg-blue-900 active:scale-95'
            }`}
          >
            {loading ? 'Signing in...' : 'SIGN IN →'}
          </button>
        </form>

        <p className="text-center text-gray-400 text-xs mt-5">
          SAFRICA LOTTO AI • Powered by advanced pattern analysis
        </p>
      </div>
    </div>
  );
}
