
import React from 'react';

interface CodePageDisplayProps {
  pageId: number;
  code: string;
}

const CodePageDisplay: React.FC<CodePageDisplayProps> = ({ pageId, code }) => {
  return (
    <div className="a4-page page-break bg-[#0a0a0c] flex flex-col p-[25mm] relative overflow-hidden">
      {/* Decorative circuitry-like pattern for code vibe */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[120px] rounded-full -mr-20 -mt-20"></div>
      
      <header className="mb-8 flex justify-between items-start relative z-10">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-[2px] bg-indigo-500"></div>
            <h2 className="text-indigo-400 text-[11px] font-mono font-black uppercase tracking-[0.4em]">Developer Archive</h2>
          </div>
          <h3 className="text-white text-2xl font-black tracking-tight">Source Manifest</h3>
          <p className="text-zinc-500 text-[10px] font-mono">FILE_PTR: <span className="text-zinc-300">HTML_ROOT/P{pageId}_CORE.BIN</span></p>
        </div>
        <div className="border-2 border-zinc-800 bg-black/40 px-5 py-3 rounded-2xl text-white text-xs font-mono flex flex-col items-center shadow-lg">
          <span className="text-zinc-500 text-[8px] uppercase tracking-widest mb-1">Index ID</span>
          <span className="text-lg font-bold">#{pageId + 8}</span>
        </div>
      </header>

      <div className="flex-1 bg-[#050505] p-10 rounded-3xl border border-white/5 shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)] overflow-hidden relative group">
        <div className="absolute top-4 right-6 flex space-x-1.5 no-print">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20"></div>
        </div>
        
        <pre className="text-zinc-400 text-[11px] leading-6 font-mono whitespace-pre-wrap relative z-10 h-full">
          <code className="block">
            {code}
          </code>
        </pre>
      </div>

      <footer className="mt-10 pt-8 border-t border-white/5 flex justify-between items-center text-[9px] text-zinc-600 font-mono tracking-widest uppercase relative z-10">
        <div className="flex items-center space-x-6">
          <div className="flex flex-col">
            <span className="text-zinc-700">Project Integrity</span>
            <span className="text-indigo-900 font-black">VALIDATED_2024</span>
          </div>
          <div className="w-px h-6 bg-zinc-900"></div>
          <div className="flex flex-col">
            <span className="text-zinc-700">Protocol</span>
            <span className="text-zinc-500">HTML_1.0_STRICT</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-zinc-800 font-bold">CONFIDENTIAL_APPENDIX</p>
          <p className="text-[7px] text-zinc-900 mt-0.5">SHA-256: 4A7E...F2D1</p>
        </div>
      </footer>
    </div>
  );
};

export default CodePageDisplay;
