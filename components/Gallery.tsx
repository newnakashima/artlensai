import React from 'react';
import { PAINTINGS } from '../constants';
import { Painting, Language } from '../types';

interface GalleryProps {
  onSelect: (painting: Painting) => void;
  language: Language;
}

const Gallery: React.FC<GalleryProps> = ({ onSelect, language }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {PAINTINGS.map((painting) => (
          <div 
            key={painting.id}
            onClick={() => onSelect(painting)}
            className="group relative cursor-pointer break-inside-avoid"
          >
            <div className="relative overflow-hidden rounded-lg bg-stone-800 aspect-[3/4] shadow-xl transition-transform duration-500 group-hover:-translate-y-2">
                <img 
                    src={painting.thumbnailUrl} 
                    alt={painting.title[language]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <p className="text-museum-gold font-serif text-sm italic mb-1">{painting.year}</p>
                    <h3 className="text-white font-serif text-xl leading-tight mb-1">{painting.title[language]}</h3>
                    <p className="text-stone-300 text-sm">{painting.artist[language]}</p>
                </div>
            </div>
            
            {/* Mobile label */}
            <div className="mt-4 px-2 sm:hidden">
                <h3 className="text-white font-serif text-lg">{painting.title[language]}</h3>
                <p className="text-stone-400 text-sm">{painting.artist[language]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;