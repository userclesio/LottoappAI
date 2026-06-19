import { Navigate, useLocation } from 'react-router-dom';

export function isAuthenticated(): boolean {
  try {
    const raw = localStorage.getItem('safrica_auth');
    if (!raw) return false;
    const data = JSON.parse(raw);
    return !!data?.email;
  } catch {
    return false;
  }
}

export function logout() {
  localStorage.removeItem('safrica_auth');
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
}
