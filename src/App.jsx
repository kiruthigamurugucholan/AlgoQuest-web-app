import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import AppShell from './components/navigation/AppShell';
import { LoadingState } from './components/common/StateFeedback';

const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Onboarding = lazy(() => import('./pages/Onboarding'));
const Personalize = lazy(() => import('./pages/Personalize'));
const Home = lazy(() => import('./pages/Home'));
const DailyQuest = lazy(() => import('./pages/DailyQuest'));
const QuestMap = lazy(() => import('./pages/QuestMap'));
const LessonPlayer = lazy(() => import('./pages/LessonPlayer'));
const QuizHub = lazy(() => import('./pages/QuizHub'));
const Quiz = lazy(() => import('./pages/Quiz'));
const VisualizerLab = lazy(() => import('./pages/VisualizerLab'));
const PuzzlePage = lazy(() => import('./pages/PuzzlePage'));
const AIAlly = lazy(() => import('./pages/AIAlly'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="aq-page">
        <LoadingState message="Restoring your session..." />
      </div>
    );
  }
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
        <Suspense
          fallback={
            <div className="aq-page">
              <LoadingState message="Loading page..." />
            </div>
          }
        >
          <Routes>
            <Route path="/onboarding" element={<PublicOnlyRoute><Onboarding /></PublicOnlyRoute>} />
            <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
            <Route path="/forgot-password" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
            <Route path="/personalize" element={<ProtectedRoute><Personalize /></ProtectedRoute>} />

            <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
              <Route path="/" element={<Home />} />
              <Route path="/daily-quest" element={<DailyQuest />} />
              <Route path="/quest-map" element={<QuestMap />} />
              <Route path="/lesson/:topicId/:lessonId" element={<LessonPlayer />} />
              <Route path="/quiz-hub" element={<QuizHub />} />
              <Route path="/quiz/:topicSlug/:difficulty" element={<Quiz />} />
              <Route path="/visualizer" element={<VisualizerLab />} />
              <Route path="/puzzles" element={<PuzzlePage />} />
              <Route path="/ai-ally" element={<AIAlly />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
