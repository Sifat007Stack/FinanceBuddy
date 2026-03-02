import React from 'react';
import { motion } from 'motion/react';
import { GearItem } from '../types';
import { Wrench, AlertTriangle, CheckCircle } from 'lucide-react';

interface InventoryTabProps {
  gear: GearItem[];
}

export default function InventoryTab({ gear }: InventoryTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-900 pb-2">
        <h4 className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-black">Tactical Inventory Status</h4>
        <span className="text-[8px] text-gray-700 font-bold uppercase">Active_Assets: {gear.length}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gear.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0a0a0a] border border-gray-900 p-5 rounded-sm group hover:border-[#fde047]/30 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-sm ${
                  item.status === 'operational' ? 'bg-emerald-500/10 text-emerald-500' :
                  item.status === 'damaged' ? 'bg-yellow-500/10 text-yellow-500' :
                  'bg-red-500/10 text-red-500'
                }`}>
                  {item.status === 'operational' ? <CheckCircle size={16} /> :
                   item.status === 'damaged' ? <Wrench size={16} /> :
                   <AlertTriangle size={16} />}
                </div>
                <div>
                  <h5 className="text-sm font-black tracking-tight uppercase">{item.name}</h5>
                  <p className="text-[8px] text-gray-600 uppercase tracking-widest mt-0.5">Status: {item.status}</p>
                </div>
              </div>
              <span className="text-xs font-black text-gray-500">{item.durability}%</span>
            </div>

            <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${item.durability}%` }}
                className={`h-full ${
                  item.durability > 70 ? 'bg-emerald-500' :
                  item.durability > 30 ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
