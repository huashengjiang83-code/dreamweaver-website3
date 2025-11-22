import React, { useState } from 'react';
import { DreamResponse } from '../types';
import { Card, Button, Divider } from './UIComponents';
import { Share2, RefreshCw, BookOpen } from 'lucide-react';

interface DreamResultProps {
  result: DreamResponse;
  onReset: () => void;
}

const DreamResult: React.FC<DreamResultProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'culture' | 'science'>('culture');

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in-up pb-20">
      
      {/* Header Controls */}
      <div className="flex justify-between items-center mb-8">
        <Button variant="outline" onClick={onReset} className="!py-2 !px-4 text-sm !border-stone-300 !text-stone-500 hover:!text-ink hover:!border-ink">
          <RefreshCw size={14} /> 重置梦境
        </Button>
        <div className="flex gap-3">
          <Button variant="secondary" className="!py-2 !px-4 text-sm !bg-stone-800 !text-stone-100">
            <Share2 size={14} /> 分享结缘
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: The "Talisman" Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-8">
            <div className="relative group perspective">
              <Card className="bg-[#FDFBF7] border-none shadow-2xl relative overflow-hidden transition-transform duration-700 transform hover:scale-[1.01]">
                
                {/* Decorative Borders */}
                <div className="absolute top-2 left-2 right-2 bottom-2 border border-stone-200 pointer-events-none rounded-lg"></div>
                <div className="absolute top-3 left-3 right-3 bottom-3 border border-stone-100 pointer-events-none rounded-lg"></div>

                {/* Traditional Cloud Pattern Overlay */}
                <div className="absolute top-0 right-0 w-48 h-48 opacity-[0.03] pointer-events-none">
                   <svg viewBox="0 0 100 100" fill="currentColor" className="text-ink">
                      <path d="M50 0 C20 0 0 20 0 50 C0 80 20 100 50 100 C80 100 100 80 100 50 C100 20 80 0 50 0 Z M50 90 C30 90 10 70 10 50 C10 30 30 10 50 10 C70 10 90 30 90 50 C90 70 70 90 50 90 Z" />
                   </svg>
                </div>

                <div className="p-8 relative z-10 flex flex-col items-center text-center min-h-[540px] justify-between">
                  
                  {/* Header */}
                  <div className="w-full flex flex-col items-center">
                    <div className="text-xs font-serif tracking-[0.4em] text-stone-400 uppercase mb-2">Dream Analysis</div>
                    <h3 className="font-calligraphy text-3xl text-ink mb-1">梦境映照</h3>
                    <div className="w-12 h-[1px] bg-cinnabar/50 my-4"></div>
                  </div>

                  {/* Omen Centerpiece */}
                  <div className="relative py-6">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-cinnabar/10 rounded-full animate-spin-slow"></div>
                    <div className="font-calligraphy text-6xl text-cinnabar drop-shadow-sm">
                      {result.cultural.omen}
                    </div>
                    <div className="mt-2 font-serif text-stone-400 text-xs tracking-widest">吉凶指数</div>
                  </div>
                  
                  {/* The Poem */}
                  <div className="w-full bg-stone-50/50 p-6 rounded-sm border-l-2 border-cinnabar/20 my-4">
                     <div className="font-serif text-lg text-ink/90 leading-loose whitespace-pre-wrap font-medium">
                        {result.cultural.poem}
                     </div>
                  </div>

                  {/* Footer Summary */}
                  <div className="w-full mt-4">
                    <p className="text-xs text-stone-500 font-serif leading-relaxed border-t border-stone-100 pt-4 italic">
                      “ {result.summary} ”
                    </p>
                    
                    <div className="mt-6 flex justify-between items-end opacity-60">
                        <div className="text-[10px] text-stone-300 text-left">
                            <p>ONEIRIC MIRROR</p>
                            <p>{new Date().toLocaleDateString('zh-CN')}</p>
                        </div>
                        <div className="w-12 h-12 border border-stone-200 p-0.5">
                            <div className="w-full h-full bg-ink text-paper flex items-center justify-center text-[8px] writing-vertical font-serif">
                                梦境<br/>解析
                            </div>
                        </div>
                    </div>
                  </div>

                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Analysis Tabs */}
        <div className="lg:col-span-7">
          <div className="bg-white/80 backdrop-blur rounded-xl shadow-sm border border-stone-100 overflow-hidden min-h-[600px]">
            
            {/* Tabs */}
            <div className="flex border-b border-stone-100">
              <button
                onClick={() => setActiveTab('culture')}
                className={`flex-1 py-5 text-center font-serif transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === 'culture' 
                    ? 'bg-stone-50/50 text-cinnabar font-bold text-lg' 
                    : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
                }`}
              >
                <BookOpen size={18} className={activeTab === 'culture' ? 'text-cinnabar' : 'opacity-50'} />
                <span>周公解梦</span>
              </button>
              <button
                onClick={() => setActiveTab('science')}
                className={`flex-1 py-5 text-center font-serif transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeTab === 'science' 
                    ? 'bg-stone-50/50 text-indigo-900 font-bold text-lg' 
                    : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
                }`}
              >
                <span className="text-lg">Ψ</span>
                <span>心理科学</span>
              </button>
            </div>

            {/* Content Area */}
            <div className="p-8 md:p-10 animate-fade-in">
              {activeTab === 'culture' ? (
                <div className="space-y-10">
                  <section>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-1 h-6 bg-cinnabar"></div>
                      <h4 className="font-calligraphy text-2xl text-ink">传统释义</h4>
                    </div>
                    <p className="text-stone-600 leading-loose text-lg font-serif text-justify">
                      {result.cultural.interpretation}
                    </p>
                  </section>
                  
                  <Divider label="五行与命理" />

                  <section className="bg-paper p-6 rounded-lg border border-stone-100">
                    <div className="flex gap-4 items-start">
                         <div className="p-3 bg-stone-200 text-stone-600 rounded-full font-serif shrink-0">
                             五行
                         </div>
                         <p className="text-stone-700 leading-relaxed font-serif mt-1">
                            {result.cultural.fiveElements}
                         </p>
                    </div>
                  </section>
                </div>
              ) : (
                <div className="space-y-8">
                   <section>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-1 h-6 bg-indigo-900"></div>
                        <h4 className="font-serif text-xl text-indigo-950 font-bold">心理画像 & 情绪</h4>
                    </div>
                    
                    <div className="mb-6">
                        <div className="text-sm text-stone-400 uppercase tracking-wider mb-2">Core Emotion</div>
                        <div className="text-2xl text-indigo-900 font-serif">
                            {result.scientific.emotionalState}
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {result.scientific.keywords.map((k, i) => (
                            <span key={i} className="px-4 py-1.5 bg-indigo-50 text-indigo-800 text-sm rounded-full border border-indigo-100 font-medium shadow-sm">
                                {k}
                            </span>
                        ))}
                     </div>
                  </section>

                  <Divider />

                  <section>
                    <h4 className="font-serif text-lg text-indigo-950 font-bold mb-4">潜意识投射</h4>
                    <p className="text-stone-600 leading-relaxed text-justify font-sans">
                      {result.scientific.subconsciousProjection}
                    </p>
                  </section>

                  <section className="mt-8 bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 shadow-sm">
                    <h5 className="text-indigo-900 font-bold mb-3 flex items-center gap-2">
                        <SparklesIcon /> 心理建议
                    </h5>
                    <p className="text-indigo-900/80 text-sm leading-relaxed">
                      {result.scientific.psychologicalAdvice}
                    </p>
                  </section>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple internal icon component
const SparklesIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-500">
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
);

export default DreamResult;