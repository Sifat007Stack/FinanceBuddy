import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Transaction } from '../types';
import { Calendar, ChevronRight, TrendingDown, TrendingUp, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MonthlyTabProps {
  transactions: Transaction[];
}

export default function MonthlyTab({ transactions }: MonthlyTabProps) {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [sortBy, setSortBy] = useState<'date' | 'amount' | 'description'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return ['all', ...Array.from(cats)];
  }, [transactions]);

  const monthlyData = useMemo(() => {
    const data: Record<string, { month: string; total: number; count: number }> = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleString('default', { month: 'short', year: '2-digit' });
      
      if (!data[key]) {
        data[key] = { month: monthName, total: 0, count: 0 };
      }
      data[key].total += t.amount;
      data[key].count += 1;
    });

    return Object.entries(data)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([key, value]) => ({ ...value, key }));
  }, [transactions]);

  const activeMonthData = useMemo(() => {
    if (!selectedMonth) return null;
    const filtered = transactions.filter(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      // Month match
      if (key !== selectedMonth) return false;
      
      // Category filter
      if (selectedCategory !== 'all' && t.category !== selectedCategory) return false;
      
      // Date range filter
      if (startDate && new Date(t.date) < new Date(startDate)) return false;
      if (endDate && new Date(t.date) > new Date(endDate)) return false;
      
      return true;
    });

    return filtered.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'amount') {
        comparison = a.amount - b.amount;
      } else if (sortBy === 'description') {
        comparison = a.description.localeCompare(b.description);
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [selectedMonth, transactions, selectedCategory, startDate, endDate, sortBy, sortOrder]);

  const currentMonthKey = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }, []);

  // Set initial selected month to current if not set
  React.useEffect(() => {
    if (!selectedMonth && monthlyData.length > 0) {
      const currentExists = monthlyData.find(d => d.key === currentMonthKey);
      setSelectedMonth(currentExists ? currentExists.key : monthlyData[monthlyData.length - 1].key);
    }
  }, [monthlyData, selectedMonth, currentMonthKey]);

  // Reset filters when month changes
  const handleMonthSelect = (key: string) => {
    setSelectedMonth(key);
    setStartDate('');
    setEndDate('');
    setSelectedCategory('all');
    setSortBy('date');
    setSortOrder('desc');
  };

  const clearFilters = () => {
    setStartDate('');
    setEndDate('');
    setSelectedCategory('all');
    setSortBy('date');
    setSortOrder('desc');
  };

  return (
    <div className="space-y-8">
      {/* Monthly Overview Chart */}
      <div className="bg-[#0a0a0a] border border-[#fde047]/10 p-6 rounded-sm bat-glow">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Calendar className="text-[#fde047]" size={18} />
            <h4 className="text-[10px] text-[#fde047] uppercase tracking-[0.4em] font-black">Monthly Expenditure Analysis</h4>
          </div>
          <div className="text-[8px] text-gray-600 uppercase tracking-widest font-bold">Vector: Historical_Data</div>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} onClick={(data) => data && data.activePayload && handleMonthSelect(data.activePayload[0].payload.key)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#4b5563', fontSize: 10, fontWeight: 'bold' }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#4b5563', fontSize: 10, fontWeight: 'bold' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                cursor={{ fill: '#1a1a1a' }}
                contentStyle={{ backgroundColor: '#050505', border: '1px solid #333', borderRadius: '4px' }}
                itemStyle={{ color: '#fde047', fontSize: '12px', fontWeight: 'bold' }}
                labelStyle={{ color: '#666', fontSize: '10px', marginBottom: '4px', textTransform: 'uppercase' }}
              />
              <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                {monthlyData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.key === selectedMonth ? '#fde047' : '#1a1a1a'} 
                    stroke={entry.key === selectedMonth ? '#fde047' : '#333'}
                    className="cursor-pointer transition-all duration-300"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Selected Month Stats */}
        <div className="space-y-6">
          <div className="bg-[#0a0a0a] border border-gray-900 p-6 rounded-sm">
            <h5 className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-black mb-6">Tactical Summary: {selectedMonth}</h5>
            
            {monthlyData.find(d => d.key === selectedMonth) ? (
              <div className="space-y-6">
                <div>
                  <p className="text-[8px] text-gray-600 uppercase tracking-widest mb-1">Total Deployment</p>
                  <p className="text-3xl font-black text-[#fde047] tracking-tighter">
                    ${monthlyData.find(d => d.key === selectedMonth)?.total.toLocaleString()}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/40 p-3 border border-gray-900 rounded-sm">
                    <p className="text-[7px] text-gray-700 uppercase tracking-widest mb-1">Mission Count</p>
                    <p className="text-lg font-black">{monthlyData.find(d => d.key === selectedMonth)?.count}</p>
                  </div>
                  <div className="bg-black/40 p-3 border border-gray-900 rounded-sm">
                    <p className="text-[7px] text-gray-700 uppercase tracking-widest mb-1">Avg per Mission</p>
                    <p className="text-lg font-black">
                      ${Math.round((monthlyData.find(d => d.key === selectedMonth)?.total || 0) / (monthlyData.find(d => d.key === selectedMonth)?.count || 1)).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-900">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] text-gray-600 uppercase font-bold">Trend Analysis</span>
                    {monthlyData.length > 1 && monthlyData.findIndex(d => d.key === selectedMonth) > 0 ? (
                      (() => {
                        const idx = monthlyData.findIndex(d => d.key === selectedMonth);
                        const current = monthlyData[idx].total;
                        const prev = monthlyData[idx - 1].total;
                        const diff = ((current - prev) / prev) * 100;
                        return (
                          <div className={`flex items-center gap-1 ${diff > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                            {diff > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                            <span className="text-[10px] font-black">{Math.abs(diff).toFixed(1)}%</span>
                          </div>
                        );
                      })()
                    ) : (
                      <span className="text-[8px] text-gray-800 font-bold">INSUFFICIENT_DATA</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-[10px] text-gray-700 italic">Select a vector from the chart above.</p>
            )}
          </div>
        </div>

        {/* Selected Month Transactions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-900 pb-2">
            <div className="flex items-center gap-4">
              <h4 className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-black">Monthly Mission Log</h4>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`p-1 rounded-sm transition-colors ${showFilters ? 'bg-[#fde047] text-black' : 'text-gray-600 hover:text-[#fde047] hover:bg-gray-900'}`}
              >
                <Filter size={14} />
              </button>
            </div>
            <span className="text-[8px] text-gray-700 font-bold uppercase">Entries: {activeMonthData?.length || 0}</span>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-[#0a0a0a] border border-gray-900 p-4 rounded-sm grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4">
                  <div>
                    <label className="text-[8px] text-gray-600 uppercase tracking-widest font-bold mb-1 block">Category Vector</label>
                    <select 
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full bg-black border border-gray-800 text-[10px] text-gray-300 p-2 rounded-sm focus:border-[#fde047] outline-none transition-colors uppercase font-bold"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[8px] text-gray-600 uppercase tracking-widest font-bold mb-1 block">Start Temporal Bound</label>
                    <input 
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-black border border-gray-800 text-[10px] text-gray-300 p-2 rounded-sm focus:border-[#fde047] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[8px] text-gray-600 uppercase tracking-widest font-bold mb-1 block">End Temporal Bound</label>
                    <div className="flex gap-2">
                      <input 
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full bg-black border border-gray-800 text-[10px] text-gray-300 p-2 rounded-sm focus:border-[#fde047] outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[8px] text-gray-600 uppercase tracking-widest font-bold mb-1 block">Sort By Vector</label>
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="w-full bg-black border border-gray-800 text-[10px] text-gray-300 p-2 rounded-sm focus:border-[#fde047] outline-none transition-colors uppercase font-bold"
                    >
                      <option value="date">Date</option>
                      <option value="amount">Amount</option>
                      <option value="description">Description</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[8px] text-gray-600 uppercase tracking-widest font-bold mb-1 block">Sort Direction</label>
                    <div className="flex gap-2">
                      <select 
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as any)}
                        className="w-full bg-black border border-gray-800 text-[10px] text-gray-300 p-2 rounded-sm focus:border-[#fde047] outline-none transition-colors uppercase font-bold"
                      >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                      </select>
                      <button 
                        onClick={clearFilters}
                        className="p-2 bg-gray-900 text-gray-500 hover:text-red-500 transition-colors rounded-sm"
                        title="Clear Filters"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {activeMonthData?.map((t) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#0a0a0a] border border-gray-900 p-4 flex justify-between items-center group hover:border-[#fde047]/20 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-1 h-8 bg-gray-800 group-hover:bg-[#fde047] transition-colors" />
                  <div>
                    <p className="text-sm font-black tracking-tight uppercase">{t.description}</p>
                    <p className="text-[8px] text-gray-600 uppercase tracking-widest mt-0.5">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-base font-black text-gray-300">-${t.amount.toLocaleString()}</p>
                  <p className="text-[7px] text-gray-700 font-bold uppercase">ID: {t.id.slice(0, 4)}</p>
                </div>
              </motion.div>
            ))}
            {(!activeMonthData || activeMonthData.length === 0) && (
              <div className="py-10 text-center border border-dashed border-gray-900">
                <p className="text-[10px] text-gray-700 uppercase tracking-widest">No mission data matching these vectors.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
