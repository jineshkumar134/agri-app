
import React from 'react';
import { Globe, ShieldCheck, LogOut, User as UserIcon } from 'lucide-react';
import { Language, translations } from '../types';

interface HeaderProps {
  lang: Language;
  onLanguageToggle: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ lang, onLanguageToggle, isLoggedIn, onLogout }) => {
  const t = translations[lang];

  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-green-600 to-yellow-500 shadow-md shrink-0">
           <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
              <path d="M12,2L10,4H14L12,2M12,7L10,9H14L12,7M7,12V22H17V12H7M9,14H15V20H9V14Z" opacity=".3" />
              <path d="M11,10V12H13V10H11M11,14V16H13V14H11M11,18V20H13V18H11M7,12H9V14H7V12M7,16H9V18H7V16M15,12H17V14H15V12M15,16H17V18H15V16M12,2L1,12V22H23V12L12,2M12,4.5L20,12.5V20H4V12.5L12,4.5Z" />
           </svg>
        </div>
        <div>
          <h1 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight leading-tight">
            {t.title}
          </h1>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <ShieldCheck size={12} className="text-green-600" />
            Government of India
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isLoggedIn && (
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200 mr-2">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
              <UserIcon size={14} className="text-green-700" />
            </div>
            <span className="text-xs font-bold text-slate-700">Rajesh Kumar</span>
          </div>
        )}
        
        <button
          onClick={onLanguageToggle}
          className="flex items-center gap-1 px-3 py-1.5 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors text-xs font-bold text-slate-700"
          aria-label="Switch Language"
        >
          <span>A/अ</span>
          <Globe size={16} />
        </button>

        {isLoggedIn && (
          <button
            onClick={onLogout}
            className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
