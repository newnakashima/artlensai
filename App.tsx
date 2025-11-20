import React, { useState } from 'react';
import Header from './components/Header';
import Gallery from './components/Gallery';
import PaintingDetail from './components/PaintingDetail';
import { Painting, Language } from './types';
import { UI_LABELS } from './constants';

const App: React.FC = () => {
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  
  const labels = UI_LABELS[language];

  return (
    <div className="min-h-screen bg-museum-900 text-museum-50 selection:bg-museum-gold selection:text-museum-900">
      <Header language={language} setLanguage={setLanguage} />
      
      <main>
        {!selectedPainting && (
            <div className="py-16 px-4 text-center border-b border-stone-800 bg-stone-900/50">
                <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">{labels.masterpieces}</h2>
                <p className="text-stone-400 max-w-2xl mx-auto text-lg font-light">
                    {labels.explore}
                </p>
            </div>
        )}
        
        <Gallery onSelect={setSelectedPainting} language={language} />
      </main>

      {selectedPainting && (
        <PaintingDetail 
            painting={selectedPainting} 
            language={language}
            onClose={() => setSelectedPainting(null)} 
        />
      )}
      
      <footer className="bg-museum-900 border-t border-stone-800 py-8 text-center text-stone-500 text-sm">
        <p>&copy; {new Date().getFullYear()} ArtLens AI. Powered by Google Gemini.</p>
        <p className="mt-2 text-xs opacity-50">{labels.footer}</p>
      </footer>
    </div>
  );
};

export default App;