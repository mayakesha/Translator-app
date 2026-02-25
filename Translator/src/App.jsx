import React, { useState, useEffect } from 'react';

// 1. THIS IS THE CRITICAL PART: 
// We are importing all the icons used in the "Pretty" layout.
import { 
  Languages, 
  History, 
  Star, 
  Settings, 
  ArrowLeftRight 
} from 'lucide-react'; 

// 2. Importing your other project files
import LanguageSelector from './components/LanguageSelector';
import SwapButton from './components/SwapButton';
import InputArea from './components/InputArea';
import OutputArea from './components/OutputArea';
import { SUPPORTED_LANGUAGES } from './constants/languages';
import { translateText } from './services/translationService';

function App() {
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Translation logic with Debounce
  useEffect(() => {
    const doTranslate = async () => {
      if (sourceText.trim().length === 0) {
        setTranslatedText('');
        return;
      }
      setIsLoading(true);
      const result = await translateText(sourceText, sourceLang, targetLang);
      setTranslatedText(result);
      setIsLoading(false);
    };

    const delay = setTimeout(() => {
      doTranslate();
    }, 1000);

    return () => clearTimeout(delay);
  }, [sourceText, sourceLang, targetLang]);

  const handleSwap = () => {
    if (sourceLang === 'auto') return;
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
  };

  return (
    <div className="min-h-screen pb-12 bg-[#f8fafc]">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 text-indigo-600">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              {/* THIS IS LINE 57 - It requires the import above */}
              <Languages className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">SwiftTrans</span>
          </div>
          <div className="flex gap-4 text-slate-400">
             <History size={20} className="hover:text-indigo-600 cursor-pointer transition-colors" />
             <Star size={20} className="hover:text-indigo-600 cursor-pointer transition-colors" />
             <Settings size={20} className="hover:text-indigo-600 cursor-pointer transition-colors" />
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-[32px] shadow-2xl shadow-indigo-100/50 border border-slate-100 overflow-hidden">
          
          <div className="px-8 py-6 border-b border-slate-50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="w-full">
                <LanguageSelector 
                  label="From" 
                  languages={SUPPORTED_LANGUAGES} 
                  selectedLanguage={sourceLang} 
                  onSelect={setSourceLang} 
                />
              </div>

              <SwapButton onSwap={handleSwap} disabled={sourceLang === 'auto'} />

              <div className="w-full">
                <LanguageSelector 
                  label="To" 
                  languages={SUPPORTED_LANGUAGES.filter(l => l.code !== 'auto')} 
                  selectedLanguage={targetLang} 
                  onSelect={setTargetLang} 
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 min-h-[400px]">
            <div className="p-8 md:border-r border-slate-100">
              <InputArea 
                value={sourceText} 
                onChange={setSourceText} 
                onClear={() => setSourceText('')} 
              />
            </div>

            <div className="p-8 bg-slate-50/40 relative">
              <OutputArea 
                value={translatedText} 
                isLoading={isLoading} 
                languageCode={targetLang}
              />
            </div>
          </div>
        </div>

        {/* Footer Feature Badges */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-indigo-50/50 p-4 rounded-2xl flex items-center gap-4 border border-indigo-100/50">
              <div className="bg-indigo-100 p-2 rounded-xl text-indigo-600 font-bold text-sm">AI</div>
              <p className="text-xs text-indigo-900 font-medium">Neural Machine Translation</p>
           </div>
           <div className="bg-emerald-50/50 p-4 rounded-2xl flex items-center gap-4 border border-emerald-100/50">
              <div className="bg-emerald-100 p-2 rounded-xl text-emerald-600 font-bold text-sm">SEC</div>
              <p className="text-xs text-emerald-900 font-medium">Secure processing</p>
           </div>
           <div className="bg-amber-50/50 p-4 rounded-2xl flex items-center gap-4 border border-amber-100/50">
              <div className="bg-amber-100 p-2 rounded-xl text-amber-600 font-bold text-sm">TTS</div>
              <p className="text-xs text-amber-900 font-medium">Voice output</p>
           </div>
        </div>
      </main>
    </div>
  );
}

export default App;