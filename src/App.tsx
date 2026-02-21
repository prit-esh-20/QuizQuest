import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Auth from './pages/auth/Auth';
import ParticipantLayout from './layouts/ParticipantLayout';
import ConductorLayout from './layouts/ConductorLayout';
import ParticipantDashboard from './pages/participant/ParticipantDashboard';
import QuizPage from './pages/participant/QuizPage';
import Leaderboard from './pages/participant/Leaderboard';
import Profile from './pages/participant/Profile';
import AdminDashboard from './pages/conductor/AdminDashboard';
import CreateQuiz from './pages/conductor/CreateQuiz';
import ManageQuestions from './pages/conductor/ManageQuestions';
import Analytics from './pages/conductor/Analytics';
import ResultPage from './pages/participant/ResultPage';
import ParticleBackground from './components/ParticleBackground';
import { AuthProvider, useAuth } from './components/AuthContext';

const DashboardRedirect = () => {
  const { user, activeRole } = useAuth();
  if (!user) return <Navigate to="/auth" />;
  return <Navigate to={`/${activeRole}/dashboard`} />;
};

function AppContent() {
  return (
    <div className="relative min-h-screen bg-background text-white overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 min-h-screen flex flex-col">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<DashboardRedirect />} />

          <Route path="/participant" element={<ParticipantLayout />}>
            <Route path="dashboard" element={<ParticipantDashboard />} />
            <Route path="quiz/:id" element={<QuizPage />} />
            <Route path="result/:id" element={<ResultPage />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route path="/conductor" element={<ConductorLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="create" element={<CreateQuiz />} />
            <Route path="manage/:id" element={<ManageQuestions />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
