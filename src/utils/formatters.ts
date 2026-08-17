import { ExpenseCategory, ExpenseStatus } from '../types';

export const formatCurrency = (amount: number, symbol = '$', currencyCode = 'USD'): string => {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return `${symbol}0.00`;
  }
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${symbol}${formatted}`;
};

export const formatDate = (dateString?: string): string => {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
};

export const getCategoryLabel = (category: ExpenseCategory): string => {
  switch (category) {
    case 'purchases':
      return 'School Purchases';
    case 'travel_subsistence':
      return 'Teacher Travel & Subsistence';
    case 'meetings_refreshments':
      return 'Meetings & Allowances';
    case 'salaries':
      return 'Staff Salaries';
    case 'contract_wages':
      return 'Contract Job Wages';
    default:
      return 'Expense';
  }
};

export const getCategoryShortLabel = (category: ExpenseCategory): string => {
  switch (category) {
    case 'purchases':
      return 'Purchases';
    case 'travel_subsistence':
      return 'T & S (Travel)';
    case 'meetings_refreshments':
      return 'Meetings & Allowances';
    case 'salaries':
      return 'Salaries';
    case 'contract_wages':
      return 'Contract Wages';
    default:
      return 'Expense';
  }
};

export const getCategoryBadgeStyle = (category: ExpenseCategory) => {
  switch (category) {
    case 'purchases':
      return {
        bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dot: 'bg-emerald-500',
        text: 'text-emerald-700',
      };
    case 'travel_subsistence':
      return {
        bg: 'bg-blue-50 text-blue-800 border-blue-200',
        dot: 'bg-blue-500',
        text: 'text-blue-700',
      };
    case 'meetings_refreshments':
      return {
        bg: 'bg-amber-50 text-amber-800 border-amber-200',
        dot: 'bg-amber-500',
        text: 'text-amber-700',
      };
    case 'salaries':
      return {
        bg: 'bg-purple-50 text-purple-800 border-purple-200',
        dot: 'bg-purple-500',
        text: 'text-purple-700',
      };
    case 'contract_wages':
      return {
        bg: 'bg-rose-50 text-rose-800 border-rose-200',
        dot: 'bg-rose-500',
        text: 'text-rose-700',
      };
    default:
      return {
        bg: 'bg-slate-50 text-slate-800 border-slate-200',
        dot: 'bg-slate-500',
        text: 'text-slate-700',
      };
  }
};

export const getStatusBadgeStyle = (status: ExpenseStatus) => {
  switch (status) {
    case 'Approved & Paid':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'Pending Approval':
      return 'bg-amber-100 text-amber-800 border-amber-300';
    case 'Draft':
      return 'bg-slate-100 text-slate-700 border-slate-300';
    case 'Reimbursed':
      return 'bg-teal-100 text-teal-800 border-teal-300';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-300';
  }
};

export const generateVoucherNumber = (category: ExpenseCategory, count: number): string => {
  const prefixMap: Record<ExpenseCategory, string> = {
    purchases: 'PUR',
    travel_subsistence: 'TS',
    meetings_refreshments: 'MTG',
    salaries: 'SAL',
    contract_wages: 'WAG',
  };
  const prefix = prefixMap[category] || 'EXP';
  const year = new Date().getFullYear();
  const num = String(count + 1).padStart(4, '0');
  return `SCH-${prefix}-${year}-${num}`;
};
