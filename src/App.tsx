import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthGuard } from './components/AuthGuard';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import { GameSelectionScreen } from './screens/GameSelectionScreen';
import { DrawDateScreen } from './screens/DrawDateScreen';
import { AILoadingScreen } from './screens/AILoadingScreen';
import { AIResultsScreen } from './screens/AIResultsScreen';
import { ManualSelectionScreen } from './screens/ManualSelectionScreen';
import { ManualResultsScreen } from './screens/ManualResultsScreen';

function Protected({ element }: { element: React.ReactNode }) {
  return <AuthGuard>{element}</AuthGuard>;
}

function RootRedirect() {
  const welcomed = localStorage.getItem('safrica_welcomed');
  if (!welcomed) return <Navigate to="/welcome" replace />;
  return <Protected element={<GameSelectionScreen />} />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/welcome" element={<WelcomeScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/" element={<RootRedirect />} />
      <Route path="/draw-dates" element={<Protected element={<DrawDateScreen />} />} />
      <Route path="/loading" element={<Protected element={<AILoadingScreen />} />} />
      <Route path="/results" element={<Protected element={<AIResultsScreen />} />} />
      <Route path="/manual" element={<Protected element={<ManualSelectionScreen />} />} />
      <Route path="/manual-results" element={<Protected element={<ManualResultsScreen />} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
