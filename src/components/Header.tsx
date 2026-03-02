import React from 'react';
import { User, Wifi, Battery, ShieldCheck } from 'lucide-react';
import ThemeSwitcher, { Theme } from './ThemeSwitcher';

interface HeaderProps {
  userName: string;
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const BatLogo = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4c-1.5 0-2.5 1-3 2.5C8.5 5 7 4 5 4c-2 0-4 2-4 5 0 3.5 3 7 11 11 8-4 11-7.5 11-11 0-3-2-5-4-5-2 0-3.5 1-4 2.5-.5-1.5-1.5-2.5-3-2.5z" />
    <path d="M12 6c.5 1.5 1.5 2.5 3 2.5 2 0 4-2 4-5 0 3.5-3 7-11 11-8-4-11-7.5-11-11 0-3 2-5 4-5 2 0 3.5 1 4 2.5.5-1.5 1.5-2.5 3-2.5z" opacity=".2"/>
    <path d="M12 4c.5 1.5 1.5 2.5 3 2.5 2 0 4-2 4-5 0 3.5-3 7-11 11-8-4-11-7.5-11-11 0-3 2-5 4-5 2 0 3.5 1 4 2.5.5-1.5 1.5-2.5 3-2.5z" transform="scale(-1, 1) translate(-24, 0)"/>
    {/* Simplified Bat Shape */}
    <path d="M2 10c0-3 2-5 4-5 1.5 0 2.5 1 3 2.5.5-1.5 1.5-2.5 3-2.5s2.5 1 3 2.5c.5-1.5 1.5-2.5 3-2.5 2 0 4 2 4 5 0 4-5 9-10 12-5-3-10-8-10-12z" className="fill-black" />
  </svg>
);

export default function Header({ userName, currentTheme, onThemeChange }: HeaderProps) {
  return (
    <header className="border-b-2 border-[#fde047]/20 bg-[#050505] px-6 py-3 relative overflow-hidden transition-colors duration-300" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#fde047]/30 to-transparent" style={{ backgroundImage: `linear-gradient(to right, transparent, var(--accent-muted), transparent)` }} />
      
      <div className="max-w-7xl mx-auto flex justify-between items-center relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#fde047] flex items-center justify-center rounded-sm bat-glow transform -skew-x-12 transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }}>
            <div className="transform skew-x-12">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black">
                <path d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21z" />
                <path d="M12 6c.5 1.5 1.5 2.5 3 2.5 2 0 4-2 4-5 0 3.5-3 7-11 11-8-4-11-7.5-11-11 0-3 2-5 4-5 2 0 3.5 1 4 2.5.5-1.5 1.5-2.5 3-2.5z" className="fill-[#fde047]" style={{ fill: 'var(--accent)' }} transform="scale(0.8) translate(3, 3)"/>
                {/* Real Bat Shape */}
                <path d="M12 6c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm0 1c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1z" className="fill-black" />
                <path d="M12 18s-8-4-8-9c0-2 1.5-3.5 3.5-3.5 1.5 0 2.5 1 3 2.5.5-1.5 1.5-2.5 3-2.5 2 0 3.5 1.5 3.5 3.5 0 5-8 9-8 9z" className="fill-black" />
                <path d="M12 18l-1-1s-4-2-4-5c0-1 1-2 2-2s2 1 2 2c0-1 1-2 2-2s2 1 2 2c0 3-4 5-4 5l-1 1z" className="fill-black" />
              </svg>
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-black tracking-[-0.1em] uppercase leading-none text-[#fde047] transition-colors duration-300" style={{ color: 'var(--accent)' }}>Bat-Computer</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[9px] text-gray-500 tracking-[0.5em] uppercase font-bold">Secure Terminal v4.2</span>
              <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <ThemeSwitcher currentTheme={currentTheme} onThemeChange={onThemeChange} />
          
          <div className="flex items-center gap-4 text-gray-600">
            <Wifi size={14} className="text-emerald-500" />
            <Battery size={14} className="text-[#fde047]" style={{ color: 'var(--accent)' }} />
            <ShieldCheck size={14} className="text-emerald-500" />
          </div>
          
          <div className="flex items-center gap-4 border-l border-gray-800 pl-8">
            <div className="text-right hidden md:block">
              <p className="text-[9px] text-gray-500 uppercase tracking-[0.3em] font-bold">Operative</p>
              <p className="text-sm font-black text-white tracking-tighter">BRUCE_WAYNE.EXE</p>
            </div>
            <div className="w-10 h-10 border-2 border-[#fde047]/40 p-1 rounded-sm rotate-45 overflow-hidden transition-colors duration-300" style={{ borderColor: 'var(--accent-muted)' }}>
              <div className="-rotate-45 w-full h-full bg-gray-900 flex items-center justify-center">
                <User size={18} className="text-[#fde047] transition-colors duration-300" style={{ color: 'var(--accent)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
