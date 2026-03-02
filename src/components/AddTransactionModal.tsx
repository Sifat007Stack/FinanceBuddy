import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Transaction } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

export default function AddTransactionModal({ isOpen, onClose, onAdd }: ModalProps) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Tactical Gear');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      amount: parseFloat(amount),
      description,
      category,
      type: 'expense'
    });
    setAmount('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#050505] border-2 border-[#fde047]/30 w-full max-w-md p-10 relative bat-glow transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-[#fde047] animate-pulse transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }} />
        
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-[#fde047] transition-colors" style={{ color: 'var(--text-secondary)' }}>
          <X size={24} />
        </button>
        
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2 h-6 bg-[#fde047] transition-colors duration-300" style={{ backgroundColor: 'var(--accent)' }} />
          <h2 className="text-[#fde047] font-black uppercase tracking-[0.3em] text-sm transition-colors duration-300" style={{ color: 'var(--accent)' }}>Secure_Mission_Entry</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-600 font-black">Expenditure_Value ($)</label>
            <input 
              type="number" 
              required
              autoFocus
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-black border border-gray-800 p-4 text-xl text-white focus:border-[#fde047] outline-none transition-all font-black tracking-tighter"
              style={{ borderColor: 'var(--border-color)' }}
              placeholder="0.00"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-600 font-black">Mission_Parameters</label>
            <input 
              type="text" 
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-black border border-gray-800 p-4 text-white focus:border-[#fde047] outline-none transition-all font-bold"
              style={{ borderColor: 'var(--border-color)' }}
              placeholder="e.g. CRYPTONITE_NEUTRALIZER"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[9px] uppercase tracking-[0.4em] text-gray-600 font-black">Asset_Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-black border border-gray-800 p-4 text-white focus:border-[#fde047] outline-none transition-all font-bold appearance-none cursor-pointer"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <option>Tactical Gear</option>
              <option>Vehicle Maintenance</option>
              <option>Intelligence Gathering</option>
              <option>Medical Supplies</option>
              <option>Base Operations</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-[#fde047] text-black font-black uppercase py-5 tracking-[0.4em] hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(253,224,71,0.2)]" style={{ backgroundColor: 'var(--accent)' }}>
            Authorize_Expenditure
          </button>
          
          <div className="text-center">
            <span className="text-[7px] text-gray-800 uppercase tracking-[0.5em] font-bold">Encrypted via Bat-Mainframe</span>
          </div>
        </form>
      </div>
    </div>
  );
}
