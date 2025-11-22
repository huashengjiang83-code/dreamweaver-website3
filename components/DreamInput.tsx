import React, { useState, useEffect } from 'react';
import { InterpretationMode } from '../types';
import { Button } from './UIComponents';
import { Mic, Sparkles, Send, Moon, ScrollText } from 'lucide-react';

interface DreamInputProps {
  onAnalyze: (text: string, mode: InterpretationMode) => void;
  isAnalyzing: boolean;
}

const DreamInput: React.FC<DreamInputProps> = ({ onAnalyze, isAnalyzing }) => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<InterpretationMode>(InterpretationMode.ORACLE);
  const [placeholder, setPlaceholder] = useState('');

  // Typing effect for placeholder
  useEffect(() => {
    const fullText = mode === InterpretationMode.ORACLE 
      ? "昨夜忽梦溪亭日暮，沉醉不知归路..." 
      : "梦中坠落无底深渊，醒来心悸未平...";
    
    let i = 0;
    setPlaceholder('');
    const interval = setInterval(() => {
      setPlaceholder(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 80);

    return () => clearInterval(interval);
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isAnalyzing) {
      onAnalyze(text, mode);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-fade-in">
      
      {/* Mode Switcher */}
      <div className="flex justify-center gap-6">
        <button
          onClick={() => setMode(InterpretationMode.ORACLE)}
          className={`group relative px-8 py-3 transition-all duration-500 ${
            mode === InterpretationMode.ORACLE 
              ? 'text-ink' 
              : 'text-stone-400 hover:text-stone-600'
          }`}
        >
          <div className="flex flex-col items-center gap-1">
            <span className={`font-calligraphy text-2xl ${mode === InterpretationMode.ORACLE ? 'scale-110' : 'scale-100'} transition-transform duration-300`}>解签</span>
            <span className="text-[10px] uppercase tracking-widest font-serif">Oracle</span>
          </div>
          {mode === InterpretationMode.ORACLE && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-cinnabar rounded-full mt-2"></div>
          )}
        </button>
        
        <button
          onClick={() => setMode(InterpretationMode.THERAPIST)}
          className={`group relative px-8 py-3 transition-all duration-500 ${
            mode === InterpretationMode.THERAPIST 
              ? 'text-cinnabar' 
              : 'text-stone-400 hover:text-stone-600'
          }`}
        >
           <div className="flex flex-col items-center gap-1">
            <span className={`font-calligraphy text-2xl ${mode === InterpretationMode.THERAPIST ? 'scale-110' : 'scale-100'} transition-transform duration-300`}>问心</span>
            <span className="text-[10px] uppercase tracking-widest font-serif">Therapist</span>
          </div>
          {mode === InterpretationMode.THERAPIST && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-cinnabar rounded-full mt-2"></div>
          )}
        </button>
      </div>

      {/* Input Area - Styled like Xuan Paper */}
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative bg-[#FDFBF7] shadow-xl rounded-sm p-1 border border-stone-200 transition-all duration-500 hover:shadow-2xl hover:shadow-tea/10">
          {/* Inner Double Border */}
          <div className="relative border-2 border-stone-100 rounded-sm p-6 focus-within:border-tea/30 transition-colors duration-500">
            
            {/* Corner Decorations */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-stone-300"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-stone-300"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-stone-300"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-stone-300"></div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-48 bg-transparent resize-none focus:outline-none font-serif text-lg text-ink leading-loose placeholder:text-stone-300/70 text-justify"
              placeholder={placeholder}
              disabled={isAnalyzing}
            />
            
            <div className="absolute bottom-4 right-6 flex items-center gap-3">
              <button 
                type="button" 
                className="p-2 text-stone-300 hover:text-cinnabar transition-colors duration-300"
                title="语音输入 (Coming Soon)"
              >
                <Mic size={20} strokeWidth={1.5} />
              </button>
              
              <div className="h-4 w-[1px] bg-stone-200"></div>

              <Button 
                type="submit" 
                disabled={!text.trim() || isAnalyzing}
                className={`!py-2 !px-6 !rounded-md !text-sm !font-serif tracking-widest transition-all duration-500 ${
                  text.trim() ? 'bg-cinnabar text-paper shadow-cinnabar/20' : 'bg-stone-200 text-stone-400 shadow-none cursor-not-allowed'
                }`}
              >
                {isAnalyzing ? (
                    <span className="flex items-center gap-2">
                        <span className="animate-spin">☯</span> 推演中
                    </span>
                ) : '解析'}
              </Button>
            </div>
          </div>
        </div>
      </form>
      
      <div className="text-center opacity-60">
        <p className="text-xs font-serif text-stone-400 flex items-center justify-center gap-2">
            <span className="w-8 h-[1px] bg-stone-300"></span>
            <span>融合弗洛伊德心理学与周公解梦</span>
            <span className="w-8 h-[1px] bg-stone-300"></span>
        </p>
      </div>
    </div>
  );
};

export default DreamInput;