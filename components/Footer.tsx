
import React from 'react';

interface Props {
  onAdminLogin: () => void;
}

const Footer: React.FC<Props> = ({ onAdminLogin }) => {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-bold gradient-text mb-2 tracking-tighter">sushitea.</div>
            <p className="text-sm text-slate-500">
              Transforming Environments • Growing Assets • Building Character
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Stockbit</a>
            <button 
              onClick={onAdminLogin}
              className="text-slate-800 hover:text-slate-700 transition-colors text-xs"
            >
              Login
            </button>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-600 uppercase tracking-widest font-bold">
          <div>© 2025 sushitea. All rights reserved.</div>
          <div className="mt-4 md:mt-0">Designed for the Next Generation of Engineers and Investors.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
