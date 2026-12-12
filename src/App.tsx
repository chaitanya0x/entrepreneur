import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { useTheme } from './hooks/useTheme.ts';
import { Home } from './pages/Home.tsx';
import { AdminLogin } from './pages/AdminLogin.tsx';
import { AdminDashboard } from './pages/AdminDashboard.tsx';
import {
  logoutAdminSession,
  restoreSupabaseAdminSession,
  type AdminSession,
} from './lib/api.ts';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  // Session token is kept strictly in memory (never stored in localStorage/sessionStorage)
  const [adminSession, setAdminSession] = useState<AdminSession | null>(null);

  useEffect(() => {
    restoreSupabaseAdminSession().then((session) => {
      if (session) {
        setAdminSession(session);
      }
    });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (path: string, sectionId?: string) => {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
      }

      if (path === '/' && sectionId) {
        window.setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const handleLogout = useCallback(async () => {
    if (adminSession) {
      await logoutAdminSession(adminSession.mode);
    }
    setAdminSession(null);
    navigate('/admin/login');
  }, [adminSession, navigate]);

  const isAdminRoute =
    currentPath === '/admin' ||
    currentPath === '/admin/' ||
    currentPath === '/admin/login';

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 transition-colors duration-200 dark:bg-[#09090B] dark:text-neutral-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        currentPath={currentPath}
      />

      {isAdminRoute ? (
        adminSession ? (
          <AdminDashboard
            session={adminSession}
            onLogout={handleLogout}
            onNavigateHome={() => navigate('/', 'home')}
          />
        ) : (
          <AdminLogin
            onLoginSuccess={(session) => {
              setAdminSession(session);
              navigate('/admin');
            }}
            onNavigateHome={() => navigate('/', 'home')}
          />
        )
      ) : (
        <>
          <Home />
          <Footer onNavigate={navigate} />
        </>
      )}
    </div>
  );
}
