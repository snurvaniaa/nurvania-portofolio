
import React from 'react';
import { NavItem } from '../types';

interface Props {
  activeSection: string;
  isAdmin: boolean;
  onAdminClick: () => void;
}

const Navbar: React.FC<Props> = ({ activeSection, isAdmin, onAdminClick }) => {
  const items: NavItem[] = [
    { label: 'Home', href: '#home' },
    { label: 'Roles', href: '#about' },
    { label: 'Works', href: '#projects' },
    { label: 'Expertise', href: '#investing' },
    { label: 'Ask AI', href: '#ai' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold gradient-text tracking-tighter">
        sushitea.
      </div>
      <div className="hidden md:flex space-x-8">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`text-sm font-medium transition-colors hover:text-emerald-400 ${
              activeSection === item.href.slice(1) ? 'text-emerald-400' : 'text-slate-400'
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>
      <div className="flex items-center space-x-4">
        {!isAdmin ? (
          <button 
            onClick={onAdminClick}
            className="text-xs text-slate-500 hover:text-white transition-colors uppercase tracking-widest font-bold hidden md:block"
          >
            Admin
          </button>
        ) : (
          <span className="text-xs text-emerald-400 uppercase tracking-widest font-bold">Admin Active</span>
        )}
        <button className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-5 py-2 rounded-full text-xs font-bold transition-all transform hover:scale-105">
          Connect
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
