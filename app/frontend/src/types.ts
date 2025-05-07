export interface Account {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  transactions: Transaction[];
}

export interface Transaction {
  id: number;
  accountId: number;
  amount: number;
  name: string;
  transactionType: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface DonutData {
  name: string;
  value: number;
}

export interface BarData {
  name: string;
}