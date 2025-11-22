import React, { useState } from 'react';
import { DreamResponse, InterpretationMode } from './types';
import { interpretDream } from './services/geminiService';
import DreamInput from './components/DreamInput';
import DreamResult from './components/DreamResult';
import { Spinner } from './components/UIComponents';
import { Cloud } from 'lucide-react';

const App: React.FC = () => {
  const [result, setResult] = useState<DreamResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string, mode: InterpretationMode) => {
    setLoading(true);
    setError(null);
    try {
      const data = await interpretDream(text, mode);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("天机未显，网络微恙。请检查您的 API Key 设置或稍后再试。");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-cinnabar selection:text-white overflow-x-hidden relative">
      
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.4] z-0 bg-noise mix-blend-multiply"></div>

      {/* Traditional Vector Background (Subtle Mountains) */}
      <div className="fixed bottom-0 left-0 w-full h-[40vh] z-0 opacity-10 pointer-events-none text-tea">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
            <path fill="currentColor" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            <path fill="currentColor" fillOpacity="0.5" d="M0,160L48,176C96,192,192,224,288,229.3C384,235,480,213,576,192C672,171,768,149,864,154.7C960,160,1056,192,1152,208C1248,224,1344,224,1392,224L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <header className="relative z-20 w-full p-8 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-4 select-none cursor-pointer group" onClick={handleReset}>
           <div className="p-3 bg-ink text-paper rounded-lg shadow-lg transition-transform group-hover:scale-105 group-hover:rotate-3">
             <span className="font-serif text-xl font-bold">梦</span>
           </div>
           <div>
             <h1 className="font-calligraphy text-3xl text-ink tracking-wide group-hover:text-cinnabar transition-colors duration-500">梦境映照</h1>
             <p className="text-[10px] text-stone-500 uppercase tracking-[0.3em]">Oneiric Mirror</p>
           </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 py-4 flex flex-col items-center min-h-[70vh] justify-center">
        
        {!result && !loading && (
          <div className="text-center space-y-6 mb-12 animate-fade-in-down">
             <div className="inline-block mb-4">
                <Cloud className="w-12 h-12 text-stone-300 mx-auto opacity-50" strokeWidth={1} />
             </div>
            <h2 className="font-serif text-4xl md:text-5xl text-ink leading-snug">
              <span className="block text-xl md:text-2xl text-stone-500 mb-2 font-light tracking-widest">潜意识的低语</span>
              <span className="font-calligraphy text-6xl md:text-7xl text-cinnabar drop-shadow-sm">解梦 · 问心</span>
            </h2>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center space-y-8 z-50">
            <Spinner />
            <div className="space-y-2 text-center">
                <div className="font-calligraphy text-2xl text-ink animate-pulse">
                正在推演天机...
                </div>
                <div className="text-xs text-stone-400 font-serif tracking-widest">
                Consulting the Zhou Gong & Freud
                </div>
            </div>
          </div>
        ) : result ? (
          <DreamResult result={result} onReset={handleReset} />
        ) : (
          <DreamInput onAnalyze={handleAnalyze} isAnalyzing={loading} />
        )}

        {error && (
          <div className="mt-8 px-6 py-3 bg-red-50 border-l-4 border-cinnabar text-stone-600 rounded-r-lg text-sm font-serif animate-shake shadow-sm">
            {error}
          </div>
        )}

      </main>

      {/* Traditional Footer Seal / Watermark */}
      <div className="fixed bottom-8 right-8 z-50 select-none pointer-events-none opacity-90 mix-blend-multiply">
        <div className="relative group">
             {/* The Seal Body */}
            <div className="yin-ni w-[72px] h-[72px] shadow-lg flex flex-col items-center justify-center border-2 border-red-900/10 rounded-sm transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                {/* Seal Text Grid 2x2: Right-to-Left Columns */}
                <div className="grid grid-cols-2 gap-x-1 gap-y-0 text-paper font-calligraphy text-lg leading-none p-1">
                    {/* Right Column (First in Traditional) */}
                    <div className="flex flex-col items-center justify-center gap-0.5 border-r border-white/30 pr-1">
                         <span>花</span>
                         <span>生</span>
                    </div>
                    {/* Left Column */}
                    <div className="flex flex-col items-center justify-center gap-0.5 pl-1">
                         <span>酱</span>
                         <span>制</span>
                    </div>
                </div>
            </div>
            {/* Smudge effect */}
            <div className="absolute -bottom-1 -right-1 w-full h-full bg-cinnabar blur-md -z-10 opacity-20"></div>
        </div>
      </div>

      <footer className="relative z-10 py-8 text-center text-stone-400 text-[10px] font-serif tracking-widest opacity-60">
        ONEIRIC MIRROR &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;