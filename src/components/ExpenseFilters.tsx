import React from 'react';
import { ExpenseFilter, PaymentMethod } from '../types';
import { Search, Filter, RotateCcw, Calendar, CheckCircle2 } from 'lucide-react';

interface ExpenseFiltersProps {
  filters: ExpenseFilter;
  setFilters: React.Dispatch<React.SetStateAction<ExpenseFilter>>;
  departments: string[];
  totalResults: number;
}

export const ExpenseFilters: React.FC<ExpenseFiltersProps> = ({
  filters,
  setFilters,
  departments,
  totalResults,
}) => {
  const handleReset = () => {
    setFilters({
      searchQuery: '',
      category: filters.category, // keep current active tab
      startDate: '',
      endDate: '',
      department: 'all',
      paymentMethod: 'all',
      status: 'all',
      sortBy: 'date-desc',
    });
  };

  const isFiltered =
    filters.searchQuery !== '' ||
    filters.startDate !== '' ||
    filters.endDate !== '' ||
    filters.department !== 'all' ||
    filters.paymentMethod !== 'all' ||
    filters.status !== 'all';

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3.5 mb-4 shadow-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 items-center">
        
        {/* Search input */}
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="filter-search-input"
            type="text"
            placeholder="Search payee, title, voucher no, purpose..."
            value={filters.searchQuery}
            onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 text-slate-800 placeholder-slate-400"
          />
        </div>

        {/* Department Filter */}
        <div>
          <select
            id="filter-department-select"
            value={filters.department}
            onChange={(e) => setFilters((prev) => ({ ...prev, department: e.target.value }))}
            className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
          >
            <option value="all">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Method Filter */}
        <div>
          <select
            id="filter-payment-method"
            value={filters.paymentMethod}
            onChange={(e) => setFilters((prev) => ({ ...prev, paymentMethod: e.target.value }))}
            className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
          >
            <option value="all">All Payment Methods</option>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Cheque">Cheque</option>
            <option value="Mobile Money">Mobile Money</option>
            <option value="Credit/Debit Card">Card</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <select
            id="filter-status-select"
            value={filters.status}
            onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
            className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
          >
            <option value="all">All Statuses</option>
            <option value="Approved & Paid">Approved & Paid</option>
            <option value="Pending Approval">Pending Approval</option>
            <option value="Draft">Draft</option>
            <option value="Reimbursed">Reimbursed</option>
          </select>
        </div>

        {/* Sort By */}
        <div>
          <select
            id="filter-sort-by"
            value={filters.sortBy}
            onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
            className="w-full py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
            <option value="payee">Payee (A-Z)</option>
          </select>
        </div>

      </div>

      {/* Date Range Sub-row & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-2.5 pt-2.5 border-t border-slate-100 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-slate-500 flex items-center gap-1 text-[11px] font-medium">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            Date Range:
          </span>
          <input
            id="filter-start-date"
            type="date"
            value={filters.startDate}
            onChange={(e) => setFilters((prev) => ({ ...prev, startDate: e.target.value }))}
            className="py-1 px-2 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <span className="text-slate-400">to</span>
          <input
            id="filter-end-date"
            type="date"
            value={filters.endDate}
            onChange={(e) => setFilters((prev) => ({ ...prev, endDate: e.target.value }))}
            className="py-1 px-2 text-xs bg-slate-50 border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-slate-500 font-medium text-xs">
            Showing <strong className="text-slate-800">{totalResults}</strong> matching records
          </span>

          {isFiltered && (
            <button
              id="btn-reset-filters"
              onClick={handleReset}
              className="text-xs text-rose-600 hover:text-rose-700 font-medium flex items-center gap-1 hover:underline"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
