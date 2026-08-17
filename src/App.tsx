import React, { useState, useEffect, useMemo } from 'react';
import { 
  ExpenseItem, 
  ExpenseCategory, 
  SchoolProfile, 
  BudgetCategory, 
  ExpenseFilter 
} from './types';
import { 
  initialExpenses, 
  initialBudgets, 
  initialSchoolProfile 
} from './data/initialData';
import { Header } from './components/Header';
import { StatsOverview } from './components/StatsOverview';
import { ExpenseTabs } from './components/ExpenseTabs';
import { ExpenseFilters } from './components/ExpenseFilters';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseModal } from './components/ExpenseModal';
import { VoucherModal } from './components/VoucherModal';
import { ReportModal } from './components/ReportModal';
import { BudgetManager } from './components/BudgetManager';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { SchoolSettingsModal } from './components/SchoolSettingsModal';
import { 
  Plus, 
  Download, 
  FileText, 
  SlidersHorizontal, 
  PieChart, 
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';

const STORAGE_KEYS = {
  EXPENSES: 'school_expenses_data_v1',
  BUDGETS: 'school_budgets_data_v1',
  PROFILE: 'school_profile_data_v1',
};

export default function App() {
  // 1. Persistent State
  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EXPENSES);
      return saved ? JSON.parse(saved) : initialExpenses;
    } catch {
      return initialExpenses;
    }
  });

  const [budgets, setBudgets] = useState<BudgetCategory[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BUDGETS);
      return saved ? JSON.parse(saved) : initialBudgets;
    } catch {
      return initialBudgets;
    }
  });

  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : initialSchoolProfile;
    } catch {
      return initialSchoolProfile;
    }
  });

  // Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
    } catch (e) {
      console.error('Failed to persist expenses', e);
    }
  }, [expenses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
    } catch (e) {
      console.error('Failed to persist budgets', e);
    }
  }, [budgets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(schoolProfile));
    } catch (e) {
      console.error('Failed to persist profile', e);
    }
  }, [schoolProfile]);

  // 2. Navigation & Views
  const [activeView, setActiveView] = useState<'expenses' | 'analytics' | 'budgets'>('expenses');

  // 3. Modals State
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseItem | null>(null);

  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);
  const [selectedVoucherItem, setSelectedVoucherItem] = useState<ExpenseItem | null>(null);

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // 4. Filtering & Search State
  const [filters, setFilters] = useState<ExpenseFilter>({
    searchQuery: '',
    category: 'all',
    startDate: '',
    endDate: '',
    department: 'all',
    paymentMethod: 'all',
    status: 'all',
    sortBy: 'date-desc',
  });

  // Extract unique departments for dropdown
  const departments = useMemo(() => {
    const set = new Set<string>();
    expenses.forEach((e) => {
      if (e.department) set.add(e.department);
    });
    // Add standard school departments if missing
    ['Science Dept', 'Administration', 'Sports', 'Boarding & Canteen', 'Estate & Maintenance', 'Humanities', 'Mathematics'].forEach((d) => set.add(d));
    return Array.from(set).sort();
  }, [expenses]);

  // Filtered & Sorted Expenses computation
  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((item) => {
        // Search Query (payee, title, voucher, description, receipt, notes, teacher name, contractor)
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchPayee = item.payee.toLowerCase().includes(q);
          const matchVoucher = item.voucherNumber.toLowerCase().includes(q);
          const matchDesc = (item.description || '').toLowerCase().includes(q);
          const matchReceipt = (item.receiptNumber || '').toLowerCase().includes(q);
          const matchDept = (item.department || '').toLowerCase().includes(q);
          const matchTeacher = item.travelDetails?.teacherName.toLowerCase().includes(q) || false;
          const matchContractor = item.contractDetails?.contractorName.toLowerCase().includes(q) || false;
          const matchEmployee = item.salaryDetails?.employeeName.toLowerCase().includes(q) || false;

          if (!matchTitle && !matchPayee && !matchVoucher && !matchDesc && !matchReceipt && !matchDept && !matchTeacher && !matchContractor && !matchEmployee) {
            return false;
          }
        }

        // Category
        if (filters.category !== 'all' && item.category !== filters.category) {
          return false;
        }

        // Department
        if (filters.department !== 'all' && item.department !== filters.department) {
          return false;
        }

        // Payment Method
        if (filters.paymentMethod !== 'all' && item.paymentMethod !== filters.paymentMethod) {
          return false;
        }

        // Status
        if (filters.status !== 'all' && item.status !== filters.status) {
          return false;
        }

        // Dates
        if (filters.startDate && item.date < filters.startDate) {
          return false;
        }
        if (filters.endDate && item.date > filters.endDate) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'date-desc') return b.date.localeCompare(a.date);
        if (filters.sortBy === 'date-asc') return a.date.localeCompare(b.date);
        if (filters.sortBy === 'amount-desc') return b.amount - a.amount;
        if (filters.sortBy === 'amount-asc') return a.amount - b.amount;
        if (filters.sortBy === 'payee') return a.payee.localeCompare(b.payee);
        return 0;
      });
  }, [expenses, filters]);

  // Handlers for expense CRUD
  const handleSaveExpense = (savedItem: ExpenseItem) => {
    setExpenses((prev) => {
      const exists = prev.some((e) => e.id === savedItem.id);
      if (exists) {
        return prev.map((e) => (e.id === savedItem.id ? savedItem : e));
      }
      return [savedItem, ...prev];
    });
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleEditExpense = (item: ExpenseItem) => {
    setEditingExpense(item);
    setIsExpenseModalOpen(true);
  };

  const handleDuplicateExpense = (item: ExpenseItem) => {
    const duplicated: ExpenseItem = {
      ...item,
      id: `exp-${Date.now()}`,
      voucherNumber: `SCH-${item.voucherNumber.split('-')[1] || 'EXP'}-${new Date().getFullYear()}-${String(expenses.length + 1).padStart(4, '0')}`,
      title: `${item.title} (Copy)`,
      date: new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [duplicated, ...prev]);
  };

  const handleViewVoucher = (item: ExpenseItem) => {
    setSelectedVoucherItem(item);
    setIsVoucherModalOpen(true);
  };

  const handleOpenAddModal = (initialCat?: ExpenseCategory) => {
    setEditingExpense(null);
    if (initialCat) {
      setFilters((prev) => ({ ...prev, category: initialCat }));
    }
    setIsExpenseModalOpen(true);
  };

  const handleRestoreData = (newExpenses: ExpenseItem[], newBudgets: BudgetCategory[], newProfile: SchoolProfile) => {
    setExpenses(newExpenses);
    setBudgets(newBudgets);
    setSchoolProfile(newProfile);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans antialiased">
      
      {/* Header with quick navigation and actions */}
      <Header
        school={schoolProfile}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenAddModal={() => handleOpenAddModal()}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        totalExpensesCount={expenses.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Top 6 KPI Metric Cards */}
        <StatsOverview
          expenses={expenses}
          school={schoolProfile}
          selectedCategory={filters.category}
          onSelectCategory={(cat) => setFilters((prev) => ({ ...prev, category: cat as any }))}
        />

        {/* View 1: Main Expenses Ledger */}
        {activeView === 'expenses' && (
          <div className="space-y-4">
            
            {/* Category Filter Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <ExpenseTabs
                activeCategory={filters.category}
                onSelectCategory={(cat) => setFilters((prev) => ({ ...prev, category: cat }))}
                expenses={expenses}
              />

              <div className="flex items-center gap-2 pb-2 sm:pb-0">
                <button
                  id="btn-quick-record-category"
                  onClick={() => handleOpenAddModal(filters.category !== 'all' ? filters.category : undefined)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>
                    Record {filters.category !== 'all' ? (filters.category === 'travel_subsistence' ? 'T&S Allowance' : filters.category === 'meetings_refreshments' ? 'Meeting Expense' : filters.category === 'salaries' ? 'Salary' : filters.category === 'contract_wages' ? 'Contract Wage' : 'Purchase') : 'Expense'}
                  </span>
                </button>
              </div>
            </div>

            {/* Filter controls toolbar */}
            <ExpenseFilters
              filters={filters}
              setFilters={setFilters}
              departments={departments}
              totalResults={filteredExpenses.length}
            />

            {/* Expenses List Table */}
            <ExpenseList
              expenses={filteredExpenses}
              school={schoolProfile}
              onViewVoucher={handleViewVoucher}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
              onDuplicate={handleDuplicateExpense}
            />

          </div>
        )}

        {/* View 2: Visual Financial Analytics */}
        {activeView === 'analytics' && (
          <AnalyticsCharts
            expenses={expenses}
            school={schoolProfile}
            budgets={budgets}
          />
        )}

        {/* View 3: Budget & Allocations Manager */}
        {activeView === 'budgets' && (
          <BudgetManager
            budgets={budgets}
            expenses={expenses}
            school={schoolProfile}
            onUpdateBudgets={setBudgets}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 mt-auto print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <strong>{schoolProfile.name}</strong> • Official Financial & Expense Management System
          </div>
          <div>
            Term: <span className="font-semibold text-slate-700">{schoolProfile.currentTerm}</span> | Approvals: {schoolProfile.principalName} (Principal) & {schoolProfile.bursarName} (Bursar)
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ExpenseModal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        onSave={handleSaveExpense}
        editingItem={editingExpense}
        school={schoolProfile}
        totalExpensesCount={expenses.length}
        departments={departments}
      />

      <VoucherModal
        item={selectedVoucherItem}
        school={schoolProfile}
        onClose={() => {
          setIsVoucherModalOpen(false);
          setSelectedVoucherItem(null);
        }}
      />

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        expenses={expenses}
        school={schoolProfile}
        budgets={budgets}
        departments={departments}
      />

      <SchoolSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        school={schoolProfile}
        onUpdateSchool={setSchoolProfile}
        expenses={expenses}
        budgets={budgets}
        onRestoreData={handleRestoreData}
      />

    </div>
  );
}
