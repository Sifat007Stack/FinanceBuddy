import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Fingerprint } from 'lucide-react';

interface AuthenticationScreenProps {
  onAuthenticated: () => void;
}

export default function AuthenticationScreen({ onAuthenticated }: AuthenticationScreenProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  const startScan = () => {
    setIsScanning(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(onAuthenticated, 500);
      }
    }, 30);
  };

  return (
    <div className="fixed inset-0 bg-[#050505] z-[100] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-[#0a0a0a] border-2 border-[#fde047]/20 p-10 relative bat-glow text-center"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-[#fde047]/10" />
        
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 border-2 border-[#fde047]/40 rounded-full flex items-center justify-center relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-t-2 border-[#fde047] rounded-full"
            />
            <Shield className="text-[#fde047] w-10 h-10" />
          </div>
        </div>

        <h1 className="text-[#fde047] text-xl font-black uppercase tracking-[0.5em] mb-2">Classified</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold mb-10">Restricted Access: Bat-Mainframe</p>

        {!isScanning ? (
          <button 
            onClick={startScan}
            className="w-full group relative flex flex-col items-center gap-4 py-8 border border-[#fde047]/20 hover:border-[#fde047]/50 transition-all bg-black/40"
          >
            <Fingerprint className="w-12 h-12 text-[#fde047] group-hover:scale-110 transition-transform" />
            <span className="text-[10px] text-[#fde047] font-black uppercase tracking-[0.4em]">Initialize Biometric Scan</span>
          </button>
        ) : (
          <div className="space-y-6">
            <div className="relative h-1 bg-gray-900 overflow-hidden rounded-full">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="absolute inset-0 bg-[#fde047] shadow-[0_0_10px_#fde047]"
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[8px] text-[#fde047] font-black uppercase tracking-widest animate-pulse">Scanning Retina...</span>
              <span className="text-[8px] text-gray-500 font-bold">{progress}%</span>
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-gray-900 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Lock size={10} className="text-gray-700" />
            <span className="text-[7px] text-gray-700 uppercase tracking-widest font-bold">AES-256 Encrypted</span>
          </div>
          <span className="text-[7px] text-gray-800 font-bold">NODE_ID: BAT-01</span>
        </div>
      </motion.div>
    </div>
  );
}
