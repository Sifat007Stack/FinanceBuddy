import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export type Theme = 'classic' | 'noir';

interface ThemeSwitcherProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export default function ThemeSwitcher({ currentTheme, onThemeChange }: ThemeSwitcherProps) {
  return (
    <div className="flex items-center gap-2 bg-black/40 border border-gray-800 p-1 rounded-sm">
      <button
        onClick={() => onThemeChange('classic')}
        className={`p-2 rounded-sm transition-all ${
          currentTheme === 'classic' 
            ? 'bg-[#fde047] text-black shadow-[0_0_10px_rgba(253,224,71,0.3)]' 
            : 'text-gray-500 hover:text-gray-300'
        }`}
        title="Classic Batman"
      >
        <Sun size={14} />
      </button>
      <button
        onClick={() => onThemeChange('noir')}
        className={`p-2 rounded-sm transition-all ${
          currentTheme === 'noir' 
            ? 'bg-white text-black shadow-[0_0_10px_rgba(255,255,255,0.3)]' 
            : 'text-gray-500 hover:text-gray-300'
        }`}
        title="Gotham Noir"
      >
        <Moon size={14} />
      </button>
    </div>
  );
}
