import React from 'react';
import { ExpenseItem, SchoolProfile, BudgetCategory } from '../types';
import { formatCurrency, getCategoryLabel, formatDate } from '../utils/formatters';
import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { PieChart as PieIcon, BarChart3, TrendingUp, CreditCard } from 'lucide-react';

interface AnalyticsChartsProps {
  expenses: ExpenseItem[];
  school: SchoolProfile;
  budgets: BudgetCategory[];
}

const CATEGORY_COLORS: Record<string, string> = {
  purchases: '#10B981', // emerald
  travel_subsistence: '#3B82F6', // blue
  meetings_refreshments: '#F59E0B', // amber
  salaries: '#8B5CF6', // purple
  contract_wages: '#F43F5E', // rose
};

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({
  expenses,
  school,
  budgets,
}) => {
  // 1. Category Distribution Data
  const categoryMap: Record<string, number> = {
    purchases: 0,
    travel_subsistence: 0,
    meetings_refreshments: 0,
    salaries: 0,
    contract_wages: 0,
  };

  expenses.forEach((item) => {
    if (categoryMap[item.category] !== undefined) {
      categoryMap[item.category] += item.amount;
    }
  });

  const categoryPieData = Object.entries(categoryMap).map(([key, value]) => ({
    name: getCategoryLabel(key as any),
    key,
    value,
    color: CATEGORY_COLORS[key] || '#94A3B8',
  }));

  // 2. Department Breakdown Data
  const departmentMap: Record<string, number> = {};
  expenses.forEach((item) => {
    const dept = item.department || 'General Administration';
    departmentMap[dept] = (departmentMap[dept] || 0) + item.amount;
  });

  const departmentBarData = Object.entries(departmentMap)
    .map(([dept, amount]) => ({
      department: dept,
      amount,
    }))
    .sort((a, b) => b.amount - a.amount);

  // 3. Payment Method Distribution
  const paymentMethodMap: Record<string, { count: number; total: number }> = {};
  expenses.forEach((item) => {
    const method = item.paymentMethod;
    if (!paymentMethodMap[method]) {
      paymentMethodMap[method] = { count: 0, total: 0 };
    }
    paymentMethodMap[method].count += 1;
    paymentMethodMap[method].total += item.amount;
  });

  const paymentData = Object.entries(paymentMethodMap).map(([method, data]) => ({
    method,
    count: data.count,
    total: data.total,
  }));

  // 4. Chronological Timeline Data
  const dateMap: Record<string, number> = {};
  const sortedExpenses = [...expenses].sort((a, b) => a.date.localeCompare(b.date));
  sortedExpenses.forEach((item) => {
    dateMap[item.date] = (dateMap[item.date] || 0) + item.amount;
  });

  const timelineData = Object.entries(dateMap).map(([date, amount]) => ({
    date: formatDate(date),
    rawDate: date,
    amount,
  }));

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
      
      {/* Overview Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Pie/Donut Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                <PieIcon className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Expense Allocation by Category</h3>
                <p className="text-xs text-slate-500">Distribution across 5 institutional cost centres</p>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-800 font-mono">
              Total: {formatCurrency(totalSpent, school.currencySymbol, school.currency)}
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={categoryPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any) => [
                    formatCurrency(Number(value), school.currencySymbol, school.currency),
                    'Expenditure',
                  ]}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#1E293B',
                    borderRadius: '8px',
                    color: '#FFF',
                    fontSize: '12px',
                  }}
                />
              </RechartsPie>
            </ResponsiveContainer>
          </div>

          {/* Legend Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-xs">
            {categoryPieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <div className="truncate">
                  <span className="text-slate-600 block text-[11px] truncate">{item.name}</span>
                  <span className="font-bold text-slate-800 text-xs">
                    {formatCurrency(item.value, school.currencySymbol, school.currency)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Spending Bar Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-blue-50 text-blue-700">
                <BarChart3 className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Expenditure by Faculty & Unit</h3>
                <p className="text-xs text-slate-500">Resource utilization across school departments</p>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentBarData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                <XAxis type="number" tickFormatter={(v) => `${school.currencySymbol}${v}`} tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis type="category" dataKey="department" tick={{ fontSize: 10, fill: '#334155' }} width={100} />
                <Tooltip
                  formatter={(value: any) => [
                    formatCurrency(Number(value), school.currencySymbol, school.currency),
                    'Disbursed',
                  ]}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#1E293B',
                    borderRadius: '8px',
                    color: '#FFF',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="amount" fill="#3B82F6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Spending Timeline Area Chart */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-purple-50 text-purple-700">
              <TrendingUp className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Disbursement Timeline</h3>
              <p className="text-xs text-slate-500">Cumulative expense flow throughout the academic calendar</p>
            </div>
          </div>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748B' }} />
              <YAxis tickFormatter={(v) => `${school.currencySymbol}${v}`} tick={{ fontSize: 10, fill: '#64748B' }} />
              <Tooltip
                formatter={(value: any) => [
                  formatCurrency(Number(value), school.currencySymbol, school.currency),
                  'Spent',
                ]}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#1E293B',
                  borderRadius: '8px',
                  color: '#FFF',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="amount" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorSpent)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payment Methods Breakdown Cards */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 mb-3">
          <CreditCard className="w-4 h-4 text-slate-600" />
          <h3 className="text-sm font-bold text-slate-900">Disbursements by Payment Method</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {paymentData.map((p) => (
            <div key={p.method} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <span className="text-slate-400 block text-[10px] font-bold uppercase">{p.method}</span>
              <span className="text-sm font-bold text-slate-800 block mt-1">
                {formatCurrency(p.total, school.currencySymbol, school.currency)}
              </span>
              <span className="text-[11px] text-slate-500 mt-0.5 block">
                {p.count} {p.count === 1 ? 'disbursement' : 'disbursements'}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
