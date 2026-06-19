import { useNavigate } from 'react-router-dom';
import { logout } from './AuthGuard';

interface HeaderProps {
  subtitle?: string;
}

export function Header({ subtitle }: HeaderProps) {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="bg-[#0a0f1e] px-4 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex flex-col leading-tight">
        <div>
          <span className="text-green-400 font-extrabold text-xl tracking-tight">SAFRICA</span>
        </div>
        <div className="-mt-1">
          <span className="text-blue-400 font-extrabold text-xl tracking-tight">LOTTO </span>
          <span className="text-red-400 font-extrabold text-xl tracking-tight">AI</span>
        </div>
        {subtitle && (
          <span className="text-blue-300 text-xs font-semibold mt-0.5">{subtitle}</span>
        )}
      </div>
      <button
        onClick={handleLogout}
        className="text-white text-sm flex items-center gap-1.5 opacity-80 hover:opacity-100 active:opacity-60 transition-opacity"
      >
        <span>→</span>
        <span>Log Out</span>
      </button>
    </header>
  );
}
