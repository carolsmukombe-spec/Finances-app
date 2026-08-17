import React, { useState } from 'react';
import { BudgetCategory, ExpenseCategory, ExpenseItem, SchoolProfile } from '../types';
import { formatCurrency, getCategoryLabel, getCategoryBadgeStyle } from '../utils/formatters';
import { 
  SlidersHorizontal, 
  AlertTriangle, 
  CheckCircle2, 
  Edit2, 
  Check, 
  Plus, 
  TrendingUp,
  PieChart
} from 'lucide-react';

interface BudgetManagerProps {
  budgets: BudgetCategory[];
  expenses: ExpenseItem[];
  school: SchoolProfile;
  onUpdateBudgets: (newBudgets: BudgetCategory[]) => void;
}

export const BudgetManager: React.FC<BudgetManagerProps> = ({
  budgets,
  expenses,
  school,
  onUpdateBudgets,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editAmount, setEditAmount] = useState<number>(0);

  const getSpentAmount = (cat: ExpenseCategory) => {
    return expenses
      .filter((e) => e.category === cat)
      .reduce((acc, curr) => acc + curr.amount, 0);
  };

  const totalAllocated = budgets.reduce((acc, b) => acc + b.allocatedAmount, 0);
  const totalSpent = expenses.reduce((acc, e) => acc + e.amount, 0);
  const overallUtilization = totalAllocated > 0 ? (totalSpent / totalAllocated) * 100 : 0;

  const handleStartEdit = (b: BudgetCategory) => {
    setEditingId(b.id);
    setEditAmount(b.allocatedAmount);
  };

  const handleSaveEdit = (id: string) => {
    const updated = budgets.map((b) => (b.id === id ? { ...b, allocatedAmount: editAmount } : b));
    onUpdateBudgets(updated);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Overview */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <SlidersHorizontal className="w-4 h-4" />
            Budget & Expenditure Health ({school.currentTerm})
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            Departmental & Category Budget Allocations
          </h2>
          <p className="text-xs text-slate-300 max-w-lg mt-1 leading-relaxed">
            Monitor real-time school expenditure against approved allocations for teacher allowances, purchases, payroll, and maintenance.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Total Allocated:</span>
            <span className="text-base font-bold text-white">
              {formatCurrency(totalAllocated, school.currencySymbol, school.currency)}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Total Expended:</span>
            <span className="text-base font-bold text-emerald-400">
              {formatCurrency(totalSpent, school.currencySymbol, school.currency)}
            </span>
          </div>

          <div>
            <span className="text-[11px] text-slate-400 block font-medium">Remaining Fund:</span>
            <span className={`text-base font-bold ${totalAllocated - totalSpent >= 0 ? 'text-white' : 'text-rose-400'}`}>
              {formatCurrency(totalAllocated - totalSpent, school.currencySymbol, school.currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Budget Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgets.map((b) => {
          const spent = getSpentAmount(b.category);
          const remaining = b.allocatedAmount - spent;
          const percentage = b.allocatedAmount > 0 ? (spent / b.allocatedAmount) * 100 : 0;
          const isOverBudget = spent > b.allocatedAmount;
          const isNearWarning = percentage >= 80 && !isOverBudget;
          const isEditing = editingId === b.id;
          const badge = getCategoryBadgeStyle(b.category);

          return (
            <div
              key={b.id}
              className={`bg-white rounded-xl border p-5 shadow-xs transition-all ${
                isOverBudget
                  ? 'border-rose-300 ring-1 ring-rose-200'
                  : isNearWarning
                  ? 'border-amber-300 ring-1 ring-amber-200'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.bg}`}>
                    {getCategoryLabel(b.category)}
                  </span>
                  <h3 className="text-sm font-bold text-slate-800 mt-1">{b.name}</h3>
                </div>

                {isOverBudget ? (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-rose-100 text-rose-700">
                    <AlertTriangle className="w-3 h-3" /> Over Budget
                  </span>
                ) : isNearWarning ? (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-amber-100 text-amber-800">
                    <AlertTriangle className="w-3 h-3" /> 80%+ Utilized
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" /> Healthy
                  </span>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5 mb-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Utilization:</span>
                  <span className="font-bold text-slate-800 font-mono">{percentage.toFixed(1)}%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOverBudget
                        ? 'bg-rose-500'
                        : isNearWarning
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, percentage)}%` }}
                  />
                </div>
              </div>

              {/* Financial Metrics */}
              <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-lg border border-slate-100 text-xs mb-3">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Spent to Date:</span>
                  <span className="font-bold text-slate-900 font-mono">
                    {formatCurrency(spent, school.currencySymbol, school.currency)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Allocated Budget:</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-0.5">
                      <input
                        type="number"
                        value={editAmount}
                        onChange={(e) => setEditAmount(Number(e.target.value))}
                        className="w-20 p-1 text-xs border border-emerald-500 rounded bg-white font-bold"
                      />
                      <button
                        onClick={() => handleSaveEdit(b.id)}
                        className="p-1 bg-emerald-600 text-white rounded hover:bg-emerald-500"
                      >
                        <Check className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900 font-mono">
                        {formatCurrency(b.allocatedAmount, school.currencySymbol, school.currency)}
                      </span>
                      <button
                        onClick={() => handleStartEdit(b)}
                        className="text-slate-400 hover:text-emerald-700 p-0.5"
                        title="Edit Budget Allocation"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Remaining:</span>
                  <span className={`font-bold font-mono ${remaining >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {formatCurrency(remaining, school.currencySymbol, school.currency)}
                  </span>
                </div>
              </div>

              {b.notes && (
                <p className="text-[11px] text-slate-500 italic">
                  Note: {b.notes}
                </p>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
