/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Crosshair, ShieldAlert, Zap, Plus, Activity, Terminal, Trash2, LayoutDashboard, Package, TrendingUp, Radio, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import { useAutomation } from './hooks/useAutomation';
import { Transaction, GearItem, MarketReport } from './types';
import AddTransactionModal from './components/AddTransactionModal';
import { getAlfredBriefing, getGothamMarketReport } from './services/geminiService';
import { Theme } from './components/ThemeSwitcher';
import AuthenticationScreen from './components/AuthenticationScreen';
import ResourceRadar from './components/ResourceRadar';
import VoiceLogger from './components/VoiceLogger';
import InventoryTab from './components/InventoryTab';

import MonthlyTab from './components/MonthlyTab';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'monthly'>('dashboard');
  
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('vigilante_theme');
    return (saved as Theme) || 'classic';
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('vigilante_transactions');
    return saved ? JSON.parse(saved) : [
      { id: '1', amount: 1200, category: 'Tactical Gear', description: 'Kevlar Reinforcement', date: new Date().toISOString(), type: 'expense' },
      { id: '2', amount: 450, category: 'Vehicle Maintenance', description: 'Tumbler Fuel Refill', date: new Date().toISOString(), type: 'expense' },
    ];
  });

  const [gear, setGear] = useState<GearItem[]>([
    { id: 'g1', name: 'Batsuit Mk. IV', durability: 85, status: 'operational' },
    { id: 'g2', name: 'Batmobile', durability: 92, status: 'operational' },
    { id: 'g3', name: 'Grappling Gun', durability: 45, status: 'damaged' },
    { id: 'g4', name: 'Batarangs (Stock)', durability: 100, status: 'operational' },
  ]);

  const [marketReport, setMarketReport] = useState<MarketReport | null>(null);
  const [income] = useState(10000); // Wayne Enterprises Stipend
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [briefing, setBriefing] = useState<string>("Analyzing financial vectors, Master Wayne...");
  const [isBriefingLoading, setIsBriefingLoading] = useState(false);

  const { currentSpend, forecast, burnRate } = useAutomation(transactions, income);

  // Crime Rate Logic: Tied to burn rate (higher burn = higher crime due to resource depletion)
  const crimeRate = Math.min(Math.max(burnRate / 2 + 10, 5), 100);

  useEffect(() => {
    localStorage.setItem('vigilante_transactions', JSON.stringify(transactions));
    
    // Update gear durability based on spending
    // If we spend on "Tactical Gear", increase durability of random gear
    const lastTransaction = transactions[0];
    if (lastTransaction && lastTransaction.category === 'Tactical Gear') {
      setGear(prev => prev.map(item => ({
        ...item,
        durability: Math.min(item.durability + 5, 100),
        status: item.durability + 5 > 70 ? 'operational' : item.durability + 5 > 30 ? 'damaged' : 'critical'
      })));
    }
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('vigilante_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  const handleAddTransaction = (data: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const generateBriefing = async () => {
    setIsBriefingLoading(true);
    const report = await getAlfredBriefing(transactions, currentSpend, forecast);
    setBriefing(report);
    
    const market = await getGothamMarketReport();
    setMarketReport({ text: market, timestamp: new Date().toLocaleTimeString() });
    
    setIsBriefingLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      generateBriefing();
    }
  }, [currentSpend, isAuthenticated]);

  if (!isAuthenticated) {
    return <AuthenticationScreen onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen text-[#e5e7eb] font-mono selection:bg-[#fde047] selection:text-black relative transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* Background Bat-Signal Glow */}
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#fde047]/5 blur-[120px] rounded-full pointer-events-none transition-colors duration-300" style={{ backgroundColor: 'var(--accent-muted)' }} />
      
      <Header userName="B. Wayne" currentTheme={theme} onThemeChange={handleThemeChange} />
      
      <main className="max-w-7xl mx-auto p-6 space-y-8 relative z-10">
        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-gray-900">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all border-b-2 ${
              activeTab === 'dashboard' ? 'border-[#fde047] text-[#fde047]' : 'border-transparent text-gray-600 hover:text-gray-400'
            }`}
          >
            <LayoutDashboard size={14} />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('monthly')}
            className={`flex items-center gap-2 px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all border-b-2 ${
              activeTab === 'monthly' ? 'border-[#fde047] text-[#fde047]' : 'border-transparent text-gray-600 hover:text-gray-400'
            }`}
          >
            <Calendar size={14} />
            Monthly Analysis
          </button>
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2 px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] transition-all border-b-2 ${
              activeTab === 'inventory' ? 'border-[#fde047] text-[#fde047]' : 'border-transparent text-gray-600 hover:text-gray-400'
            }`}
          >
            <Package size={14} />
            Inventory
          </button>
        </div>

        {activeTab === 'dashboard' ? (
          <>
            {/* System Status Bar */}
            <div className="flex items-center justify-between border-x border-t border-[#fde047]/10 bg-[#0a0a0a]/50 p-2 px-4 rounded-t-sm transition-colors duration-300" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#fde047] animate-pulse transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }} />
                  <span className="text-[8px] uppercase tracking-[0.4em] text-gray-500 font-bold">System: Online</span>
                </div>
                <div className="h-3 w-[1px] bg-gray-800" />
                <div className="flex items-center gap-2">
                  <ShieldAlert size={10} className={crimeRate > 50 ? 'text-red-500' : 'text-emerald-500'} />
                  <span className="text-[8px] uppercase tracking-[0.4em] text-gray-500 font-bold">Gotham Crime Rate: {crimeRate.toFixed(0)}%</span>
                </div>
              </div>
              <div className="text-[8px] uppercase tracking-[0.4em] text-gray-600 font-bold">
                {new Date().toLocaleTimeString()} // GOTHAM_TIME
              </div>
            </div>

            {/* Tactical HUD Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#0a0a0a] border border-[#fde047]/20 p-6 shadow-2xl relative group overflow-hidden transition-colors duration-300"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[#fde047]/30 group-hover:bg-[#fde047] transition-colors duration-300" style={{ backgroundColor: 'var(--accent-muted)' }} />
                <div className="flex justify-between text-gray-500 mb-2">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-black text-[#fde047] transition-colors duration-300" style={{ color: 'var(--accent)' }}>Resource Depletion</span>
                  <Crosshair size={14} className="text-[#fde047] animate-spin-slow transition-colors duration-300" style={{ color: 'var(--accent)' }} />
                </div>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-5xl font-black tracking-tighter">${currentSpend.toLocaleString()}</h3>
                  <span className="text-[10px] text-gray-600 font-bold uppercase">USD</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-gray-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(burnRate, 100)}%` }}
                      className={`h-full transition-colors duration-300 ${burnRate > 80 ? 'bg-red-500' : 'bg-[#fde047]'}`}
                      style={burnRate <= 80 ? { backgroundColor: 'var(--accent)' } : {}}
                    />
                  </div>
                  <span className="text-[8px] text-gray-600 font-bold">{burnRate.toFixed(0)}%</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#0a0a0a] border border-gray-800 p-6 relative group transition-colors duration-300"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gray-700 group-hover:bg-gray-500 transition-colors" />
                <div className="flex justify-between text-gray-500 mb-2">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-black">Month Projection</span>
                  <Activity size={14} className="text-gray-600" />
                </div>
                <h3 className="text-5xl font-black text-gray-400 tracking-tighter transition-colors duration-300" style={{ color: 'var(--text-secondary)' }}>${forecast.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
                <div className="mt-4 text-[8px] text-gray-700 uppercase tracking-widest font-bold">Vector: Stable_Trajectory</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className={`bg-[#0a0a0a] border p-6 relative group transition-colors duration-300 ${burnRate > 80 ? 'border-red-900/50' : 'border-emerald-900/50'}`}
                style={{ backgroundColor: 'var(--bg-secondary)' }}
              >
                <div className={`absolute top-0 left-0 w-full h-[2px] ${burnRate > 80 ? 'bg-red-600' : 'bg-emerald-500'}`} />
                <div className="flex justify-between text-gray-500 mb-2">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-black">Vigilante Status</span>
                  <ShieldAlert size={14} className={burnRate > 80 ? 'text-red-500' : 'text-emerald-500'} />
                </div>
                <h3 className={`text-5xl font-black uppercase tracking-tighter ${burnRate > 80 ? 'text-red-500' : 'text-emerald-500'}`}>
                  {burnRate > 80 ? 'CRITICAL' : 'STABLE'}
                </h3>
                <div className="mt-4 text-[8px] text-gray-700 uppercase tracking-widest font-bold">Threat_Level: {burnRate > 80 ? 'Alpha' : 'Delta'}</div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {/* Alfred's AI Mission Report */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#0a0a0a] border-2 border-[#fde047]/10 p-10 rounded-sm relative overflow-hidden group bat-glow transition-colors duration-300"
                  style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <svg viewBox="0 0 24 24" className="w-24 h-24 fill-[#fde047] transition-colors duration-300" style={{ fill: 'var(--accent)' }}>
                      <path d="M12 18s-8-4-8-9c0-2 1.5-3.5 3.5-3.5 1.5 0 2.5 1 3 2.5.5-1.5 1.5-2.5 3-2.5 2 0 3.5 1.5 3.5 3.5 0 5-8 9-8 9z" />
                    </svg>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 bg-[#fde047]/10 flex items-center justify-center rounded-sm border border-[#fde047]/20 transition-colors duration-300" style={{ backgroundColor: 'var(--accent-muted)', borderColor: 'var(--border-color)' }}>
                      <Terminal size={16} className="text-[#fde047] transition-colors duration-300" style={{ color: 'var(--accent)' }} />
                    </div>
                    <div>
                      <h4 className="text-[#fde047] text-xs font-black tracking-[0.4em] uppercase transition-colors duration-300" style={{ color: 'var(--accent)' }}>Alfred's Briefing</h4>
                      <p className="text-[8px] text-gray-600 uppercase tracking-widest mt-1">Encrypted_Channel: 0x7F2A</p>
                    </div>
                  </div>
                  
                  <div className="min-h-[80px] border-l-2 border-[#fde047]/20 pl-6 transition-colors duration-300" style={{ borderColor: 'var(--border-color)' }}>
                    {isBriefingLoading ? (
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] text-gray-600 animate-pulse">DECRYPTING...</span>
                        <div className="flex gap-1">
                          <div className="w-1 h-3 bg-[#fde047] animate-bounce transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }} />
                          <div className="w-1 h-3 bg-[#fde047] animate-bounce [animation-delay:0.2s] transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }} />
                          <div className="w-1 h-3 bg-[#fde047] animate-bounce [animation-delay:0.4s] transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }} />
                        </div>
                      </div>
                    ) : (
                      <p className="text-lg text-gray-300 max-w-4xl leading-relaxed font-medium italic transition-colors duration-300" style={{ color: 'var(--text-primary)' }}>
                        "{briefing}"
                      </p>
                    )}
                  </div>
                  
                  <button 
                    onClick={generateBriefing}
                    disabled={isBriefingLoading}
                    className="mt-8 px-10 py-4 bg-[#fde047] text-black text-[11px] font-black uppercase tracking-[0.3em] hover:bg-yellow-300 transition-all disabled:opacity-50 relative overflow-hidden group/btn transition-colors duration-300"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <span className="relative z-10">Recalibrate Analysis</span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500" />
                  </button>
                </motion.div>

                {/* Mission Log (Transactions) */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-900 pb-2 transition-colors duration-300" style={{ borderColor: 'var(--border-color)' }}>
                    <h4 className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-black">Mission Expenditure Log</h4>
                    <span className="text-[8px] text-gray-700 font-bold uppercase">Total_Entries: {transactions.length}</span>
                  </div>
                  
                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                      {transactions.map((t) => (
                        <motion.div 
                          key={t.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className="bg-[#0a0a0a]/80 border border-gray-900 p-5 flex justify-between items-center group hover:border-[#fde047]/30 transition-all hover:bg-black"
                          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                        >
                          <div className="flex items-center gap-6">
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-1 h-1 bg-gray-800 rounded-full" />
                              <div className="w-1 h-6 bg-gray-800 group-hover:bg-[#fde047] transition-colors duration-300" style={{ backgroundColor: 'var(--border-color)' }} />
                              <div className="w-1 h-1 bg-gray-800 rounded-full" />
                            </div>
                            <div>
                              <p className="text-base font-black tracking-tight group-hover:text-[#fde047] transition-colors duration-300" style={{ color: 'var(--text-primary)' }}>{t.description.toUpperCase()}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-[9px] text-gray-600 uppercase tracking-widest font-bold bg-gray-900 px-2 py-0.5 rounded-sm transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>{t.category}</span>
                                <span className="text-[9px] text-gray-700 font-bold">{new Date(t.date).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-8">
                            <div className="text-right">
                              <span className="text-xl font-black text-gray-300 tracking-tighter transition-colors duration-300" style={{ color: 'var(--text-primary)' }}>-${t.amount.toLocaleString()}</span>
                              <p className="text-[8px] text-gray-700 uppercase font-bold mt-1">Auth_Code: {t.id.slice(0, 4)}</p>
                            </div>
                            <button 
                              onClick={() => handleDeleteTransaction(t.id)}
                              className="text-gray-800 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/10 rounded-sm"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                {/* Advanced Analytics: Radar Chart */}
                <ResourceRadar transactions={transactions} />

                {/* Voice Comms */}
                <VoiceLogger onLog={(amount, desc) => handleAddTransaction({ amount, description: desc, category: 'Tactical Gear', type: 'expense' })} />

                {/* Gotham Market Report */}
                <div className="bg-[#0a0a0a] border border-[#fde047]/10 p-6 rounded-sm bat-glow">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp size={14} className="text-[#fde047]" />
                    <h4 className="text-[10px] text-[#fde047] uppercase tracking-[0.4em] font-black">Gotham Market Report</h4>
                  </div>
                  {marketReport ? (
                    <div className="space-y-4">
                      <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                        {marketReport.text}
                      </p>
                      <div className="pt-4 border-t border-gray-900 flex justify-between items-center">
                        <span className="text-[7px] text-gray-700 uppercase tracking-widest font-bold">Source: G.S.E. Feed</span>
                        <span className="text-[7px] text-gray-700 font-bold">{marketReport.timestamp}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Radio size={12} className="text-gray-700 animate-pulse" />
                      <span className="text-[8px] text-gray-700 uppercase tracking-widest font-bold">Connecting to Gotham Stock Exchange...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : activeTab === 'monthly' ? (
          <MonthlyTab transactions={transactions} />
        ) : (
          <InventoryTab gear={gear} />
        )}
      </main>

      {/* Quick Add Tactical Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-10 right-10 w-20 h-20 bg-[#fde047] shadow-[0_0_40px_rgba(253,224,71,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: 'var(--accent)' }}
      >
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity" />
        <Plus className="w-10 h-10 text-black relative z-10" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20" />
      </button>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddTransaction} 
      />
    </div>
  );
}
