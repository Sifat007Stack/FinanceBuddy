import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Transaction } from '../types';

interface ResourceRadarProps {
  transactions: Transaction[];
}

export default function ResourceRadar({ transactions }: ResourceRadarProps) {
  const categories = [
    'Tactical Gear',
    'Vehicle Maintenance',
    'Intelligence Gathering',
    'Medical Supplies',
    'Base Operations'
  ];

  const data = categories.map(cat => ({
    subject: cat,
    A: transactions
      .filter(t => t.category === cat)
      .reduce((sum, t) => sum + t.amount, 0),
    fullMark: 150,
  }));

  return (
    <div className="h-[300px] w-full bg-[#0a0a0a] border border-[#fde047]/10 p-4 rounded-sm bat-glow">
      <h4 className="text-[10px] text-[#fde047] uppercase tracking-[0.4em] mb-4 font-black">Resource Allocation Radar</h4>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="var(--border-color)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: 'var(--text-secondary)', fontSize: 8, fontWeight: 'bold' }} 
          />
          <Radar
            name="Expenditure"
            dataKey="A"
            stroke="var(--accent)"
            fill="var(--accent)"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
