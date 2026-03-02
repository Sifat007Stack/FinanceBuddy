export interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  type: 'income' | 'expense';
}

export interface AutomationResult {
  currentSpend: number;
  forecast: number;
  burnRate: number;
}

export interface GearItem {
  id: string;
  name: string;
  durability: number; // 0-100
  status: 'operational' | 'damaged' | 'critical';
}

export interface MarketReport {
  text: string;
  timestamp: string;
}
