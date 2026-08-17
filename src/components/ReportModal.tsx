import React, { useState } from 'react';
import { ExpenseItem, SchoolProfile, BudgetCategory, ExpenseCategory } from '../types';
import { formatCurrency, formatDate, getCategoryLabel } from '../utils/formatters';
import { generateExpenseReportPDF } from '../utils/pdfGenerator';
import { generateExpenseReportWord } from '../utils/docxGenerator';
import { 
  X, 
  FileText, 
  Download, 
  Printer, 
  Check, 
  Calendar, 
  Filter,
  Layers,
  Sparkles,
  FileSpreadsheet
} from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: ExpenseItem[];
  school: SchoolProfile;
  budgets: BudgetCategory[];
  departments: string[];
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  expenses,
  school,
  budgets,
  departments,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ExpenseCategory>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [datePreset, setDatePreset] = useState<'all' | 'term' | 'month' | 'custom'>('term');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');
  const [reportTitle, setReportTitle] = useState('School Expenditure & Financial Statement');
  const [isGeneratingWord, setIsGeneratingWord] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  if (!isOpen) return null;

  // Filter expenses based on report criteria
  const filteredExpenses = expenses.filter((item) => {
    // 1. Category
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // 2. Department
    if (selectedDepartment !== 'all' && item.department !== selectedDepartment) {
      return false;
    }
    // 3. Date Presets
    if (datePreset === 'month') {
      const now = new Date();
      const itemDate = new Date(item.date);
      if (itemDate.getMonth() !== now.getMonth() || itemDate.getFullYear() !== now.getFullYear()) {
        return false;
      }
    } else if (datePreset === 'custom') {
      if (customStartDate && item.date < customStartDate) return false;
      if (customEndDate && item.date > customEndDate) return false;
    }
    return true;
  });

  const totalFilteredAmount = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  const getDateRangeLabel = () => {
    if (datePreset === 'all') return 'All Historical Records';
    if (datePreset === 'term') return school.currentTerm;
    if (datePreset === 'month') return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    if (datePreset === 'custom') {
      return `${formatDate(customStartDate)} to ${formatDate(customEndDate)}`;
    }
    return 'General Period';
  };

  const handleExportPDF = () => {
    setIsGeneratingPDF(true);
    try {
      generateExpenseReportPDF(
        filteredExpenses,
        school,
        reportTitle,
        getDateRangeLabel(),
        budgets
      );
    } catch (err) {
      console.error('Error exporting PDF', err);
      alert('Failed to generate PDF report. Please check the logs.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleExportWord = async () => {
    setIsGeneratingWord(true);
    try {
      await generateExpenseReportWord(
        filteredExpenses,
        school,
        reportTitle,
        getDateRangeLabel(),
        budgets
      );
    } catch (err) {
      console.error('Error exporting Word docx', err);
      alert('Failed to generate Word document. Please check the logs.');
    } finally {
      setIsGeneratingWord(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold">Print & Export Reports</h2>
              <p className="text-xs text-slate-300">Generate official PDF or Word (.docx) documents</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700">
          
          {/* Report Title */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Report Title / Header
            </label>
            <input
              type="text"
              value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Filter 1: Category Scope */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Expense Category Scope
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'all', label: 'All 5 Categories' },
                { id: 'purchases', label: 'School Purchases Only' },
                { id: 'travel_subsistence', label: 'Teacher T&S (Travel)' },
                { id: 'meetings_refreshments', label: 'Meetings & Allowances' },
                { id: 'salaries', label: 'Staff Salaries Only' },
                { id: 'contract_wages', label: 'Contract Job Wages' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.id as any)}
                  className={`p-2 rounded-lg border text-left text-xs font-semibold transition-all ${
                    selectedCategory === c.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 2: Date Period Preset */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Reporting Time Period
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2.5">
              {[
                { id: 'term', label: `Current Term (${school.currentTerm})` },
                { id: 'month', label: 'Current Month' },
                { id: 'all', label: 'All Records' },
                { id: 'custom', label: 'Custom Date Range' },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDatePreset(d.id as any)}
                  className={`p-2 rounded-lg border text-center text-xs font-semibold transition-all ${
                    datePreset === d.id
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {datePreset === 'custom' && (
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-slate-500 text-[11px]">From:</span>
                <input
                  type="date"
                  value={customStartDate}
                  onChange={(e) => setCustomStartDate(e.target.value)}
                  className="p-1 text-xs bg-white border border-slate-200 rounded text-slate-700"
                />
                <span className="text-slate-500 text-[11px]">To:</span>
                <input
                  type="date"
                  value={customEndDate}
                  onChange={(e) => setCustomEndDate(e.target.value)}
                  className="p-1 text-xs bg-white border border-slate-200 rounded text-slate-700"
                />
              </div>
            )}
          </div>

          {/* Filter 3: Department Scope */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Department Scope
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            >
              <option value="all">All School Departments & Facilities</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Live Preview Summary Card */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Report Generation Preview Summary
            </span>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Total Filtered Entries:</span>
              <strong className="text-slate-900 font-bold">{filteredExpenses.length} transactions</strong>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Total Disbursed Sum:</span>
              <strong className="text-emerald-700 text-sm font-black font-mono">
                {formatCurrency(totalFilteredAmount, school.currencySymbol, school.currency)}
              </strong>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
              <span>Period: {getDateRangeLabel()}</span>
              <span>Dept: {selectedDepartment === 'all' ? 'All Units' : selectedDepartment}</span>
            </div>
          </div>

          {/* Action Buttons: PDF and Word */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            
            {/* PDF Report Button */}
            <button
              id="btn-download-pdf-report"
              type="button"
              disabled={isGeneratingPDF || filteredExpenses.length === 0}
              onClick={handleExportPDF}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>{isGeneratingPDF ? 'Generating PDF...' : 'Download PDF Report'}</span>
            </button>

            {/* Word (.docx) Report Button */}
            <button
              id="btn-download-word-report"
              type="button"
              disabled={isGeneratingWord || filteredExpenses.length === 0}
              onClick={handleExportWord}
              className="w-full py-3 px-4 rounded-xl bg-blue-700 hover:bg-blue-600 text-white font-bold flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50"
            >
              <FileText className="w-4 h-4 text-blue-200" />
              <span>{isGeneratingWord ? 'Generating Word Doc...' : 'Download Word (.docx)'}</span>
            </button>

          </div>

          {filteredExpenses.length === 0 && (
            <p className="text-center text-xs text-rose-500 italic">
              No transactions match these selected report filters. Please adjust your criteria.
            </p>
          )}

        </div>

      </div>
    </div>
  );
};
