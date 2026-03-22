
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 text-center z-10">
        <div className="inline-block px-4 py-1.5 mb-6 glass rounded-full border border-emerald-500/30">
          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">Available for Innovation</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-extrabold mb-8 tracking-tighter">
          Engineering <span className="gradient-text">Change</span>,<br />
          Investing in <span className="text-slate-400">Future</span>.
        </h1>
        
        <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-12 leading-relaxed">
          From the discipline of <span className="text-slate-100 font-semibold">SMAIT As-Syifa</span>, 
          pursuing Environmental Engineering at <span className="text-slate-100 font-semibold">ITB</span>, 
          while navigating the complexities of the <span className="text-slate-100 font-semibold">Stock Market</span>.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a href="#ai" className="w-full md:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10">
            Chat with sushitea AI
          </a>
          <a href="#about" className="w-full md:w-auto px-8 py-4 glass border border-white/10 text-white font-bold rounded-xl hover:bg-white/5 transition-all">
            Explore Journey
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-20">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
