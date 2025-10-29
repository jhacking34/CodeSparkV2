import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navigation } from './components/Navigation';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Home } from './pages/Home';
import { GetIdea } from './pages/GetIdea';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { QuickCapture } from './pages/QuickCapture';
import { Insights } from './pages/Insights';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="min-h-screen bg-neutral-50">
                  <Navigation />
                  <div className="pb-16 md:pb-0 md:pt-20">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/get-idea" element={<GetIdea />} />
                      <Route path="/projects" element={<Projects />} />
                      <Route path="/projects/:id" element={<ProjectDetail />} />
                      <Route path="/quick-capture" element={<QuickCapture />} />
                      <Route path="/insights" element={<Insights />} />
                    </Routes>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;