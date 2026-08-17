import React from 'react';
import { ExpenseCategory, ExpenseItem } from '../types';
import { 
  Layers, 
  ShoppingBag, 
  Car, 
  Coffee, 
  Briefcase, 
  Hammer 
} from 'lucide-react';

interface ExpenseTabsProps {
  activeCategory: 'all' | ExpenseCategory;
  onSelectCategory: (cat: 'all' | ExpenseCategory) => void;
  expenses: ExpenseItem[];
}

export const ExpenseTabs: React.FC<ExpenseTabsProps> = ({
  activeCategory,
  onSelectCategory,
  expenses,
}) => {
  const getCount = (cat: 'all' | ExpenseCategory) => {
    if (cat === 'all') return expenses.length;
    return expenses.filter((e) => e.category === cat).length;
  };

  const tabs: { id: 'all' | ExpenseCategory; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'all', label: 'All Expenses', icon: Layers },
    { id: 'purchases', label: 'School Purchases', icon: ShoppingBag },
    { id: 'travel_subsistence', label: 'Teacher T&S', icon: Car },
    { id: 'meetings_refreshments', label: 'Meetings & Allowances', icon: Coffee },
    { id: 'salaries', label: 'Staff Salaries', icon: Briefcase },
    { id: 'contract_wages', label: 'Contract Job Wages', icon: Hammer },
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-4 border-b border-slate-200 scrollbar-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeCategory === tab.id;
        const count = getCount(tab.id);

        return (
          <button
            key={tab.id}
            id={`tab-category-${tab.id}`}
            onClick={() => onSelectCategory(tab.id)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              isActive
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>{tab.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                isActive ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
