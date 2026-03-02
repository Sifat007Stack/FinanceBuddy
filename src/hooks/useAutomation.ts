import { useState, useEffect } from 'react';
import { Transaction, AutomationResult } from '../types';

export function useAutomation(transactions: Transaction[], monthlyIncome: number): AutomationResult {
  const [result, setResult] = useState<AutomationResult>({
    currentSpend: 0,
    forecast: 0,
    burnRate: 0,
  });

  useEffect(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const dayOfMonth = now.getDate();

    const monthTransactions = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const currentSpend = monthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const dailyAverage = dayOfMonth > 0 ? currentSpend / dayOfMonth : 0;
    const forecast = dailyAverage * daysInMonth;
    
    const burnRate = monthlyIncome > 0 ? (currentSpend / monthlyIncome) * 100 : 0;

    setResult({
      currentSpend,
      forecast,
      burnRate,
    });
  }, [transactions, monthlyIncome]);

  return result;
}
