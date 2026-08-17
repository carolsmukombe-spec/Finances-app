export type ExpenseCategory = 
  | 'purchases' 
  | 'travel_subsistence' 
  | 'meetings_refreshments' 
  | 'salaries' 
  | 'contract_wages';

export type PaymentMethod = 
  | 'Cash' 
  | 'Bank Transfer' 
  | 'Cheque' 
  | 'Mobile Money' 
  | 'Credit/Debit Card';

export type ExpenseStatus = 'Approved & Paid' | 'Pending Approval' | 'Draft' | 'Reimbursed';

export interface ExpenseItem {
  id: string;
  voucherNumber: string;
  category: ExpenseCategory;
  title: string;
  description?: string;
  amount: number;
  date: string; // YYYY-MM-DD
  payee: string; // Recipient name / Vendor / Teacher / Contractor / Worker
  payeeRole?: string; // e.g. "Senior Science Teacher", "Head of Maintenance", "Guest Facilitator"
  paymentMethod: PaymentMethod;
  status: ExpenseStatus;
  department?: string; // "Science Dept", "Administration", "Sports", "Boarding & Canteen", "Estate & Maintenance", "Humanities"
  approvedBy?: string;
  receiptNumber?: string;
  notes?: string;

  // Category specific fields
  // 1. General Purchases
  purchaseDetails?: {
    itemCategory: string; // Stationery, Lab Equipment, Textbooks, Cleaning, Building Materials, Food & Groceries, IT
    quantity?: number;
    unitPrice?: number;
    supplierName?: string;
    invoiceNumber?: string;
  };

  // 2. Travel & Subsistence (T&S) for Teachers/Staff
  travelDetails?: {
    teacherName: string;
    destination: string;
    purpose: string; // Workshop, Sports Fixture, Marking Centre, Field Trip, Admin Duty
    departureDate: string;
    returnDate: string;
    daysCount: number;
    transportFare: number;
    subsistencePerDiem: number;
    accommodationCost: number;
    otherAllowance?: number;
  };

  // 3. Meetings & Worker Allowances
  meetingDetails?: {
    meetingTitle: string; // Board of Governors, PTA Exec, Staff Briefing, Curriculum Review
    meetingDate: string;
    attendeesCount: number;
    refreshmentCost: number;
    sittingAllowance: number;
    venueExpenses?: number;
    beneficiaries?: string; // Names of workers/members who received stipends
  };

  // 4. Staff Salaries
  salaryDetails?: {
    employeeName: string;
    employeeId: string;
    designation: string; // Teacher, Admin, Bursar, Security, Matron, Driver
    month: string; // e.g., "August 2026"
    basicSalary: number;
    allowances: number; // Housing, Transport, Responsibility
    deductions: number; // Tax, Pension, Welfare
    netSalary: number;
    paymentReference?: string;
  };

  // 5. Contract Job Wages
  contractDetails?: {
    contractorName: string;
    jobTitle: string; // e.g. "Classroom Block 4 Painting", "Plumbing Leak Fix", "Security Relief Shift", "Exam Invigilation"
    contractType: 'Lump Sum' | 'Daily Rate' | 'Hourly Rate' | 'Piece Rate';
    daysOrHoursWorked?: number;
    ratePerUnit?: number;
    jobLocation?: string;
    supervisedBy?: string;
    isJobCompleted: boolean;
    completionDate?: string;
  };

  createdAt: string;
}

export interface BudgetCategory {
  id: string;
  category: ExpenseCategory;
  name: string;
  allocatedAmount: number;
  term: string; // e.g., "Term 1 2026"
  year: number;
  notes?: string;
}

export interface SchoolProfile {
  name: string;
  motto: string;
  address: string;
  phone: string;
  email: string;
  taxOrRegistrationNumber: string;
  currency: string; // e.g. "USD", "ZWL", "GBP", "EUR", "KES", "ZAR"
  currencySymbol: string; // e.g. "$", "£", "€", "KSh", "R"
  currentTerm: string; // e.g. "Term 2, 2026"
  principalName: string;
  bursarName: string;
  logoUrl?: string;
}

export interface ExpenseFilter {
  searchQuery: string;
  category: 'all' | ExpenseCategory;
  startDate: string;
  endDate: string;
  department: string;
  paymentMethod: string;
  status: string;
  minAmount?: number;
  maxAmount?: number;
  sortBy: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc' | 'payee';
}
