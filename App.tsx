
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginCard from './components/LoginCard';
import ReportingDashboard from './components/ReportingDashboard';
import { UserRole, Language } from './types';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.FARMER);
  const [lang, setLang] = useState<Language>(Language.EN);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLanguage = () => {
    setLang(prev => prev === Language.EN ? Language.HI : Language.EN);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-50">
      <Header 
        lang={lang} 
        onLanguageToggle={toggleLanguage} 
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />

      <main className="flex-grow flex items-center justify-center p-4 md:p-8 z-10">
        {isLoggedIn ? (
          <ReportingDashboard lang={lang} role={role} />
        ) : (
          <LoginCard 
            activeRole={role} 
            setRole={setRole} 
            lang={lang}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
};

export default App;
