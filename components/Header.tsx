import React from 'react';
import { Palette, Info, Languages } from 'lucide-react';
import { Language } from '../types';
import { UI_LABELS } from '../constants';

interface HeaderProps {
    language: Language;
    setLanguage: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const labels = UI_LABELS[language];

  return (
    <header className="sticky top-0 z-50 bg-museum-900/90 backdrop-blur-md border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-museum-gold rounded-lg">
                <Palette className="h-6 w-6 text-museum-900" />
            </div>
            <div>
                <h1 className="text-2xl font-serif font-bold text-museum-50 tracking-wide">
                    ArtLens<span className="text-museum-gold">AI</span>
                </h1>
                <p className="text-xs text-stone-400 uppercase tracking-widest hidden sm:block">
                    {labels.subtitle}
                </p>
            </div>
          </div>
          
          <nav className="flex items-center gap-4 sm:gap-6">
            {/* Language Toggles */}
            <div className="flex items-center bg-stone-800 rounded-lg p-1">
                <button 
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-colors ${language === 'en' ? 'bg-museum-gold text-museum-900' : 'text-stone-400 hover:text-white'}`}
                >
                    EN
                </button>
                <button 
                    onClick={() => setLanguage('ja')}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-colors ${language === 'ja' ? 'bg-museum-gold text-museum-900' : 'text-stone-400 hover:text-white'}`}
                >
                    JP
                </button>
            </div>

            <button className="text-stone-400 hover:text-museum-gold transition-colors flex items-center gap-2 text-sm font-medium">
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">{labels.about}</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;