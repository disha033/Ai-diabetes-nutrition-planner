import React from 'react';
import { Language } from '../types';
import { useLocalization } from '../localization';

interface HeaderProps {
  isAuthenticated: boolean;
  onNavigate: (route: '/profile' | '/plan') => void;
  onLogout: () => void;
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ isAuthenticated, onNavigate, onLogout, currentLanguage, onLanguageChange }) => {
  const { t } = useLocalization();

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-teal-600 mr-3" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
          </svg>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">
            {t('header.title')}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 border-r pr-4 mr-2">
            <button 
              onClick={() => onLanguageChange('en')} 
              className={`px-2 py-1 rounded text-sm font-bold ${currentLanguage === 'en' ? 'text-white bg-teal-600' : 'text-gray-600 hover:bg-gray-100'}`}
              aria-pressed={currentLanguage === 'en'}
            >
              EN
            </button>
            <button 
              onClick={() => onLanguageChange('hi')} 
              className={`px-2 py-1 rounded text-sm font-bold ${currentLanguage === 'hi' ? 'text-white bg-teal-600' : 'text-gray-600 hover:bg-gray-100'}`}
              aria-pressed={currentLanguage === 'hi'}
            >
              HI
            </button>
          </div>

          {isAuthenticated && (
            <nav className="flex items-center space-x-4">
               <button onClick={() => onNavigate('/profile')} className="text-gray-600 hover:text-teal-600 font-medium">{t('header.profile')}</button>
               <button onClick={() => onNavigate('/plan')} className="text-gray-600 hover:text-teal-600 font-medium">{t('header.plan')}</button>
               <button 
                  onClick={onLogout} 
                  className="bg-teal-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                 {t('header.logout')}
               </button>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
