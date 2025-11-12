import React from 'react';
import { Language } from '../types';
import { StarIcon } from './Icons';

interface LanguageSelectorProps {
  languages: Language[];
  selectedLanguage: string;
  onLanguageChange: (langCode: string) => void;
  favoritedLanguages: Set<string>;
  onToggleFavorite: (langCode: string) => void;
  isTarget?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  languages,
  selectedLanguage,
  onLanguageChange,
  favoritedLanguages,
  onToggleFavorite,
  isTarget = false
}) => {
  const favoriteLangs = languages.filter(lang => favoritedLanguages.has(lang.code));
  const otherLangs = languages.filter(lang => !favoritedLanguages.has(lang.code));

  const isFavorited = favoritedLanguages.has(selectedLanguage);

  return (
    <div className={`flex items-center space-x-2 w-full ${isTarget ? 'md:justify-end' : ''}`}>
      <button
        onClick={() => onToggleFavorite(selectedLanguage)}
        className={`p-2 rounded-full transition-colors duration-200 ${
          isFavorited 
            ? 'text-yellow-400 hover:text-yellow-300' 
            : 'text-slate-500 hover:text-slate-300'
        } focus:outline-none focus:ring-2 focus:ring-yellow-500`}
        aria-label={isFavorited ? 'Unfavorite language' : 'Favorite language'}
      >
        <StarIcon filled={isFavorited} />
      </button>
      <select
        value={selectedLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="w-full bg-slate-700 border border-slate-600 rounded-lg shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
      >
        {favoriteLangs.length > 0 && (
          <optgroup label="Favorites">
            {favoriteLangs.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </optgroup>
        )}
        <optgroup label="All Languages">
          {otherLangs.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </optgroup>
      </select>
    </div>
  );
};