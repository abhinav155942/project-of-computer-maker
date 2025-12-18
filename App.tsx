
import React, { useState, useEffect, useCallback } from 'react';
import { PAGES } from './constants';
import ReportPage from './components/ReportPage';
import CodePageDisplay from './components/CodePageDisplay';

const App: React.FC = () => {
  const [showCodePages, setShowCodePages] = useState(true);
  const [imagesLoadedCount, setImagesLoadedCount] = useState(0);
  const [isReadyForPrint, setIsReadyForPrint] = useState(false);
  const totalImages = PAGES.length;

  const preloadImages = useCallback(() => {
    setImagesLoadedCount(0);
    setIsReadyForPrint(false);
    
    PAGES.forEach(page => {
      const img = new Image();
      img.src = page.image;
      
      img.onload = () => {
        setImagesLoadedCount(prev => prev + 1);
      };
      img.onerror = () => {
        console.error(`Failed to load: ${page.image}`);
        // Still increment to allow the app to progress
        setImagesLoadedCount(prev => prev + 1);
      };
    });
  }, []);

  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  useEffect(() => {
    if (imagesLoadedCount >= totalImages && totalImages > 0) {
      // Small delay to ensure browser rendering engine has finished paint cycles
      const timer = setTimeout(() => setIsReadyForPrint(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [imagesLoadedCount, totalImages]);

  const generateCodeForPage = (id: number) => {
    const page = PAGES.find(p => p.id === id);
    if (!page) return "";

    const sectionsHtml = page.sections.map(s => `
        <h2 style="color: #2c3e50;">${s.heading}</h2>
        <p style="font-size: 14px; line-height: 1.6;">${s.body}</p>`).join('\n        ');

    return `<html>
    <head>
        <title>Project Report - Page ${id}</title>
    </head>
    <body bgcolor="#ffffff" text="#333333" style="font-family: Arial, sans-serif; padding: 40px;">
        <table width="100%" border="0">
            <tr>
                <td align="center">
                    <h1 style="color: #e67e22; font-size: 32px; margin-bottom: 5px;">${page.title}</h1>
                    <h3 style="color: #7f8c8d; font-weight: normal; margin-top: 0;">${page.subtitle || ''}</h3>
                    <hr color="#e67e22" size="4" width="200">
                </td>
            </tr>
        </table>
        
        <br>
        
        <div align="center">
            <img src="${page.image}" alt="Topic Image" width="600" style="border: 8px solid #f9f9f9; border-radius: 15px; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
        </div>

        <br>

        <p><b>Executive Summary:</b> This document provides an in-depth analysis of <u>${page.title}</u> within the context of the modern Indian academic infrastructure.</p>
        
        ${sectionsHtml}

        <br><br>
        <hr color="#eeeeee">
        
        <table width="100%">
            <tr>
                <td width="50%">
                    <font color="#95a5a6" size="2">Verified Documentation Appendix</font>
                </td>
                <td width="50%" align="right">
                    <i style="color: #7f8c8d;">${page.footer || ''}</i>
                </td>
            </tr>
        </table>
        
        <p align="center">
            <font size="1" color="#bdc3c7">STUDENT PROJECT - COMPUTER APPLICATIONS - 2024</font>
        </p>
    </body>
</html>`;
  };

  const handlePrint = () => {
    if (!isReadyForPrint) {
      if(!confirm("Some images are still being fetched. Proceed anyway?")) return;
    }
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 selection:bg-indigo-100">
      <nav className="no-print sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 px-8 py-5 flex justify-between items-center shadow-xl shadow-slate-200/40">
        <div className="flex items-center space-x-5">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-2.5 rounded-2xl shadow-xl shadow-indigo-200">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path><path d="M8 7h6"></path><path d="M8 11h8"></path></svg>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 leading-none">EduDoc Pro</h1>
            <div className="mt-2 flex items-center space-x-3">
              <span className={`inline-block w-2 h-2 rounded-full ${isReadyForPrint ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'}`}></span>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                {isReadyForPrint ? 'Asset Sync Complete' : `Syncing Visuals (${imagesLoadedCount}/${totalImages})`}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-10">
          <label className="flex items-center space-x-4 cursor-pointer group">
            <div className="flex flex-col items-end">
              <span className="text-[11px] font-extrabold text-slate-500 group-hover:text-slate-900 transition-colors uppercase tracking-wider">Include Code Annex</span>
              <span className="text-[9px] text-slate-300 font-mono">Pages 9-16</span>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={showCodePages} 
                onChange={(e) => setShowCodePages(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </div>
          </label>

          <button 
            onClick={handlePrint}
            disabled={!isReadyForPrint}
            className={`group relative pl-10 pr-12 py-4 rounded-2xl text-[13px] font-black transition-all flex items-center space-x-4 shadow-2xl active:scale-95 ${isReadyForPrint ? 'bg-slate-900 text-white shadow-slate-900/30 hover:bg-black' : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'}`}
          >
            <div className={`p-1.5 rounded-lg ${isReadyForPrint ? 'bg-white/10' : 'bg-slate-200'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            </div>
            <span>{isReadyForPrint ? 'GENERATE PDF' : 'SYNCING...'}</span>
          </button>
        </div>
      </nav>

      <main className="flex flex-col items-center pt-10">
        {PAGES.map((page) => (
          <ReportPage key={page.id} content={page} />
        ))}

        {showCodePages && PAGES.map((page) => (
          <CodePageDisplay 
            key={`code-${page.id}`} 
            pageId={page.id} 
            code={generateCodeForPage(page.id)} 
          />
        ))}
      </main>

      <div className="no-print w-full max-w-4xl mx-auto mt-20 mb-20 p-16 bg-white rounded-[40px] border border-slate-200 shadow-sm text-center">
        <h3 className="text-slate-900 font-black text-2xl mb-4 tracking-tight">Export Guidelines</h3>
        <p className="text-slate-500 text-sm max-w-xl mx-auto leading-relaxed">
          For the highest quality document, set <b>Paper Size</b> to A4 and enable <b>Background Graphics</b> in your browser's print settings.
        </p>
      </div>

      <div className="no-print fixed bottom-12 right-12">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-white border border-slate-200 p-6 rounded-3xl shadow-2xl hover:shadow-indigo-200/60 hover:-translate-y-2 transition-all group active:scale-90"
        >
          <svg className="text-slate-400 group-hover:text-indigo-600 transition-colors" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
