import React from 'react';
import { ExpenseItem, SchoolProfile } from '../types';
import { formatCurrency } from '../utils/formatters';
import { 
  ShoppingBag, 
  Car, 
  Coffee, 
  Briefcase, 
  Hammer,
  TrendingUp,
  Receipt
} from 'lucide-react';

interface StatsOverviewProps {
  expenses: ExpenseItem[];
  school: SchoolProfile;
  onSelectCategory?: (category: string) => void;
  selectedCategory?: string;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({
  expenses,
  school,
  onSelectCategory,
  selectedCategory,
}) => {
  const totalExpenditure = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const purchasesTotal = expenses
    .filter((e) => e.category === 'purchases')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const travelTotal = expenses
    .filter((e) => e.category === 'travel_subsistence')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const meetingsTotal = expenses
    .filter((e) => e.category === 'meetings_refreshments')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const salariesTotal = expenses
    .filter((e) => e.category === 'salaries')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const wagesTotal = expenses
    .filter((e) => e.category === 'contract_wages')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const cards = [
    {
      id: 'stat-all',
      key: 'all',
      title: 'Total Expenditure',
      amount: totalExpenditure,
      count: expenses.length,
      icon: TrendingUp,
      color: 'bg-slate-900 text-white border-slate-800',
      iconBg: 'bg-emerald-500/20 text-emerald-400',
      badge: 'All Categories',
    },
    {
      id: 'stat-purchases',
      key: 'purchases',
      title: 'School Purchases',
      amount: purchasesTotal,
      count: expenses.filter((e) => e.category === 'purchases').length,
      icon: ShoppingBag,
      color: 'bg-white text-slate-900 border-slate-200 hover:border-emerald-300',
      iconBg: 'bg-emerald-100 text-emerald-700',
      badge: 'Supplies & Labs',
    },
    {
      id: 'stat-travel',
      key: 'travel_subsistence',
      title: 'Teacher T&S (Travel)',
      amount: travelTotal,
      count: expenses.filter((e) => e.category === 'travel_subsistence').length,
      icon: Car,
      color: 'bg-white text-slate-900 border-slate-200 hover:border-blue-300',
      iconBg: 'bg-blue-100 text-blue-700',
      badge: 'Per Diem & Trips',
    },
    {
      id: 'stat-meetings',
      key: 'meetings_refreshments',
      title: 'Meetings & Allowances',
      amount: meetingsTotal,
      count: expenses.filter((e) => e.category === 'meetings_refreshments').length,
      icon: Coffee,
      color: 'bg-white text-slate-900 border-slate-200 hover:border-amber-300',
      iconBg: 'bg-amber-100 text-amber-700',
      badge: 'Board, PTA, Staff',
    },
    {
      id: 'stat-salaries',
      key: 'salaries',
      title: 'Staff Salaries',
      amount: salariesTotal,
      count: expenses.filter((e) => e.category === 'salaries').length,
      icon: Briefcase,
      color: 'bg-white text-slate-900 border-slate-200 hover:border-purple-300',
      iconBg: 'bg-purple-100 text-purple-700',
      badge: 'Regular Payroll',
    },
    {
      id: 'stat-wages',
      key: 'contract_wages',
      title: 'Contract Job Wages',
      amount: wagesTotal,
      count: expenses.filter((e) => e.category === 'contract_wages').length,
      icon: Hammer,
      color: 'bg-white text-slate-900 border-slate-200 hover:border-rose-300',
      iconBg: 'bg-rose-100 text-rose-700',
      badge: 'Casual & Repairs',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {cards.map((card) => {
        const IconComponent = card.icon;
        const isSelected = selectedCategory === card.key;
        return (
          <div
            key={card.id}
            id={card.id}
            onClick={() => onSelectCategory && onSelectCategory(card.key)}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer shadow-xs ${card.color} ${
              isSelected ? 'ring-2 ring-emerald-500 shadow-md scale-[1.02]' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-2">
              <span className={`p-1.5 rounded-lg ${card.iconBg}`}>
                <IconComponent className="w-4 h-4" />
              </span>
              <span className="text-[11px] font-medium text-slate-400 truncate">
                {card.count} {card.count === 1 ? 'record' : 'records'}
              </span>
            </div>

            <div className="text-xs font-semibold text-slate-600 mb-0.5 truncate">
              {card.title}
            </div>

            <div className="text-base sm:text-lg font-bold tracking-tight text-slate-900 truncate">
              {formatCurrency(card.amount, school.currencySymbol, school.currency)}
            </div>

            <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 font-medium">
              <span>{card.badge}</span>
              {totalExpenditure > 0 && (
                <span className="font-semibold text-slate-600">
                  {((card.amount / (card.key === 'all' ? 1 : totalExpenditure)) * (card.key === 'all' ? 1 : 100)).toFixed(0)}
                  {card.key === 'all' ? '' : '%'}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
