import React from 'react';
import { SchoolProfile } from '../types';
import { 
  Building2, 
  FileText, 
  Plus, 
  PieChart, 
  Settings, 
  SlidersHorizontal,
  FileSpreadsheet,
  Download
} from 'lucide-react';

interface HeaderProps {
  school: SchoolProfile;
  activeView: 'expenses' | 'analytics' | 'budgets';
  setActiveView: (view: 'expenses' | 'analytics' | 'budgets') => void;
  onOpenAddModal: () => void;
  onOpenReportModal: () => void;
  onOpenSettingsModal: () => void;
  totalExpensesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  school,
  activeView,
  setActiveView,
  onOpenAddModal,
  onOpenReportModal,
  onOpenSettingsModal,
  totalExpensesCount,
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3.5 gap-4">
          
          {/* School Brand & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-inner text-white font-black text-xl flex-shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  {school.name}
                </h1>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {school.currentTerm}
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  Currency: {school.currency} ({school.currencySymbol})
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium truncate max-w-md mt-0.5">
                {school.motto}
              </p>
            </div>
          </div>

          {/* Navigation Views & Actions */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            
            {/* View Switcher Pills */}
            <div className="bg-slate-800/90 p-1 rounded-lg border border-slate-700/80 flex items-center gap-1 text-xs font-medium">
              <button
                id="btn-view-expenses"
                onClick={() => setActiveView('expenses')}
                className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                  activeView === 'expenses'
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Expenses ({totalExpensesCount})</span>
              </button>

              <button
                id="btn-view-analytics"
                onClick={() => setActiveView('analytics')}
                className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                  activeView === 'analytics'
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                <PieChart className="w-3.5 h-3.5" />
                <span>Analytics</span>
              </button>

              <button
                id="btn-view-budgets"
                onClick={() => setActiveView('budgets')}
                className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                  activeView === 'budgets'
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Budgets</span>
              </button>
            </div>

            {/* Print / Export Reports Button */}
            <button
              id="btn-open-reports"
              onClick={onOpenReportModal}
              className="bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
              title="Generate PDF & Word Reports"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Print Reports (PDF / Word)</span>
            </button>

            {/* Quick Add Expense Button */}
            <button
              id="btn-add-expense-main"
              onClick={onOpenAddModal}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            >
              <Plus className="w-4 h-4" />
              <span>Record Expense</span>
            </button>

            {/* Settings Button */}
            <button
              id="btn-school-settings"
              onClick={onOpenSettingsModal}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors"
              title="School Profile & Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
