import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Language } from './types';
import { LANGUAGES } from './constants';
import { translateText } from './services/geminiService';
import { LanguageSelector } from './components/LanguageSelector';
import { TextArea } from './components/TextArea';
import { SwapIcon } from './components/Icons';

const App: React.FC = () => {
  const [sourceLang, setSourceLang] = useState<string>('en');
  const [targetLang, setTargetLang] = useState<string>('vi');
  const [inputText, setInputText] = useState<string>('');
  const [outputText, setOutputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [favoritedLanguages, setFavoritedLanguages] = useState<Set<string>>(() => {
    try {
      const item = window.localStorage.getItem('favoritedLanguages');
      return item ? new Set(JSON.parse(item)) : new Set(['en', 'vi', 'fr', 'es', 'ja']);
    } catch (error) {
      console.error("Failed to parse favorited languages from localStorage", error);
      return new Set(['en', 'vi', 'fr', 'es', 'ja']);
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('favoritedLanguages', JSON.stringify(Array.from(favoritedLanguages)));
    } catch (error) {
      console.error("Failed to save favorited languages to localStorage", error);
    }
  }, [favoritedLanguages]);

  const sortedLanguages = useMemo<Language[]>(() => {
    const favorites = LANGUAGES.filter(lang => favoritedLanguages.has(lang.code));
    const others = LANGUAGES.filter(lang => !favoritedLanguages.has(lang.code));
    return [...favorites, ...others];
  }, [favoritedLanguages]);

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }
    if (sourceLang === targetLang) {
      setOutputText(inputText);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const sourceLangName = LANGUAGES.find(l => l.code === sourceLang)?.name || 'auto';
      const targetLangName = LANGUAGES.find(l => l.code === targetLang)?.name || 'English';
      const translated = await translateText(inputText, sourceLangName, targetLangName);
      setOutputText(translated);
    } catch (err) {
      setError('An error occurred during translation. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, sourceLang, targetLang]);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleTranslate();
    }, 300); // Debounce translation

    return () => clearTimeout(timer);
  }, [inputText, handleTranslate]);

  const handleSwapLanguages = () => {
    const tempLang = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(tempLang);

    // Also swap the text
    const tempText = inputText;
    setInputText(outputText);
    setOutputText(tempText);
  };

  const handleToggleFavorite = (langCode: string) => {
    setFavoritedLanguages(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(langCode)) {
        newFavorites.delete(langCode);
      } else {
        newFavorites.add(langCode);
      }
      return newFavorites;
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 md:p-8 flex flex-col items-center">
      <header className="w-full max-w-5xl mb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
          Conversational Translator
        </h1>
        <p className="text-slate-400 mt-2">Dịch thuật tự nhiên như đang trò chuyện</p>
      </header>

      <main className="w-full max-w-5xl flex-grow flex flex-col bg-slate-800/50 rounded-2xl shadow-2xl shadow-slate-950/50 p-4 sm:p-6 ring-1 ring-white/10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-4 w-full">
            <div className="w-full flex-1">
              <LanguageSelector
                languages={sortedLanguages}
                selectedLanguage={sourceLang}
                onLanguageChange={setSourceLang}
                favoritedLanguages={favoritedLanguages}
                onToggleFavorite={handleToggleFavorite}
              />
            </div>
          
            <button
                onClick={handleSwapLanguages}
                className="p-2 rounded-full bg-slate-700 hover:bg-cyan-500 text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cyan-400 flex-shrink-0"
                aria-label="Swap languages"
              >
                <SwapIcon className="w-6 h-6" />
            </button>
            
            <div className="w-full flex-1">
              <LanguageSelector
                languages={sortedLanguages}
                selectedLanguage={targetLang}
                onLanguageChange={setTargetLang}
                favoritedLanguages={favoritedLanguages}
                onToggleFavorite={handleToggleFavorite}
                isTarget={true}
              />
            </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
          <TextArea
            id="source-text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text..."
            lang={sourceLang}
          />
          <TextArea
            id="target-text"
            value={outputText}
            readOnly
            isLoading={isLoading}
            error={error}
            placeholder="Translation"
            lang={targetLang}
          />
        </div>
      </main>

       <footer className="w-full max-w-5xl mt-6 text-center text-slate-500 text-sm">
        <p>Powered by Gemini. Designed for fluid, spoken-style translations.</p>
      </footer>
    </div>
  );
};

export default App;