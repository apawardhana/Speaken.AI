import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { ChatPage } from './components/ChatPage';
import { RoleplayPage } from './components/RoleplayPage';
import { ProgressPage } from './components/ProgressPage';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';

type Page = 'login' | 'register' | 'home' | 'chat' | 'roleplay' | 'progress';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('login');

  const handleNavigate = (page: 'home' | 'chat' | 'roleplay' | 'progress') => {
    setCurrentPage(page);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  // Show auth pages if not authenticated
  if (!isAuthenticated) {
    if (currentPage === 'register') {
      return (
        <RegisterPage
          onRegister={handleRegister}
          onNavigateToLogin={() => setCurrentPage('login')}
        />
      );
    }
    return (
      <LoginPage
        onLogin={handleLogin}
        onNavigateToRegister={() => setCurrentPage('register')}
      />
    );
  }

  // Show main app if authenticated
  return (
    <div className="size-full">
      {/* Navigation */}
      <Navigation currentPage={currentPage as any} onNavigate={handleNavigate} />

      {/* Page Content */}
      <div className="h-full">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'chat' && <ChatPage />}
        {currentPage === 'roleplay' && <RoleplayPage />}
        {currentPage === 'progress' && <ProgressPage />}
      </div>
    </div>
  );
}
