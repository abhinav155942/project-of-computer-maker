
import React, { useState } from 'react';
import { PageContent } from '../types';

interface ReportPageProps {
  content: PageContent;
}

const ReportPage: React.FC<ReportPageProps> = ({ content }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const accents = [
    'border-orange-500', 'border-blue-500', 'border-emerald-500', 
    'border-indigo-500', 'border-red-500', 'border-cyan-500', 
    'border-amber-500', 'border-violet-500'
  ];
  const accentColor = accents[(content.id - 1) % accents.length];

  return (
    <div className="a4-page page-break relative bg-white">
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${accentColor.replace('border-', 'bg-')} opacity-80`}></div>
      
      <header className="mb-8 pl-4">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-[10px] tracking-[0.3em] text-gray-400 uppercase font-bold">National Education Report 2024</span>
          <span className="text-[10px] text-gray-400 font-mono italic">Document Ref: IES-P{content.id}</span>
        </div>
        <div className={`h-1 w-20 ${accentColor.replace('border-', 'bg-')} mb-6`}></div>
        <h1 className="text-5xl font-black text-gray-900 leading-tight mb-4 tracking-tight">
          {content.title}
        </h1>
        {content.subtitle && (
          <p className="text-xl text-gray-600 font-medium leading-relaxed max-w-2xl border-l-4 border-gray-100 pl-6 py-1">
            {content.subtitle}
          </p>
        )}
      </header>

      <div className="flex-1 flex flex-col pl-4">
        <div className="relative mb-10 bg-gray-50 rounded-2xl overflow-hidden min-h-[320px] flex items-center justify-center border border-gray-100">
          {!isLoaded && !hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 border-4 border-slate-200 ${accentColor.replace('border-', 'border-t-')} rounded-full animate-spin mb-4`}></div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimizing Assets...</p>
              </div>
            </div>
          )}
          
          <img 
            src={content.image} 
            alt={content.title} 
            className={`w-full h-[320px] object-cover shadow-2xl border-4 border-white ring-1 ring-gray-100 rounded-2xl transition-opacity duration-500 ${isLoaded && !hasError ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setIsLoaded(true)}
            onError={() => {
              console.warn(`Fallback triggered for: ${content.title}`);
              setHasError(true);
              setIsLoaded(true);
            }}
          />

          {hasError && (
            <div className="absolute inset-0 bg-slate-50 border-4 border-white ring-1 ring-gray-100 rounded-2xl flex flex-col items-center justify-center overflow-hidden">
              {/* Themed Minimalist Graphic Placeholder */}
              <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id={`grid-${content.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-900"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${content.id})`} />
                </svg>
              </div>
              
              <div className={`w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center mb-6 relative z-10 border border-slate-100`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`w-10 h-10 ${accentColor.replace('border-', 'text-')}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
                  <path d="M8 7h6"/><path d="M8 11h8"/>
                </svg>
              </div>
              
              <div className="relative z-10 space-y-1">
                <p className="text-slate-900 font-black text-xs uppercase tracking-widest">Digital Asset: {content.id}</p>
                <p className="text-slate-400 text-[10px] font-bold italic max-w-xs px-12 leading-relaxed">
                  Visual representation of "{content.title}" is archived in the cloud repository.
                </p>
              </div>

              {/* Decorative accent for the placeholder */}
              <div className={`absolute bottom-0 right-0 w-24 h-24 ${accentColor.replace('border-', 'bg-')} opacity-10 rounded-tl-[80px]`}></div>
            </div>
          )}

          <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-gray-50 max-w-[200px] no-print">
            <p className="text-[10px] text-gray-400 uppercase tracking-tighter font-bold mb-1">Visual Context</p>
            <p className="text-[11px] text-gray-600 leading-tight italic">Exploring the vibrant landscapes of Indian academia.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 mt-4">
          {content.sections.map((section, idx) => (
            <div key={idx} className="space-y-4 relative">
              <div className={`absolute -left-6 top-1.5 w-2 h-2 rounded-full ${accentColor.replace('border-', 'bg-')}`}></div>
              <h2 className="text-2xl font-extrabold text-gray-800 tracking-tight">
                {section.heading}
              </h2>
              <p className="text-gray-700 leading-8 text-justify font-normal text-lg">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-bold tracking-widest pl-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-sm ${accentColor.replace('border-', 'bg-')}`}></div>
          <span>THE INDIAN EDUCATION SYSTEM</span>
        </div>
        <div className="bg-gray-50 px-3 py-1 rounded-full border border-gray-100 text-gray-500">
          PAGE {content.id} / 16
        </div>
      </footer>
    </div>
  );
};

export default ReportPage;
