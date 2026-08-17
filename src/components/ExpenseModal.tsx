import React, { useState, useEffect } from 'react';
import { ExpenseItem, ExpenseCategory, PaymentMethod, ExpenseStatus, SchoolProfile } from '../types';
import { generateVoucherNumber, getCategoryLabel } from '../utils/formatters';
import { 
  X, 
  ShoppingBag, 
  Car, 
  Coffee, 
  Briefcase, 
  Hammer, 
  Check, 
  Calculator,
  AlertCircle
} from 'lucide-react';

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (expense: ExpenseItem) => void;
  editingItem?: ExpenseItem | null;
  school: SchoolProfile;
  totalExpensesCount: number;
  departments: string[];
}

export const ExpenseModal: React.FC<ExpenseModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingItem,
  school,
  totalExpensesCount,
  departments,
}) => {
  const [category, setCategory] = useState<ExpenseCategory>('purchases');
  const [voucherNumber, setVoucherNumber] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [payee, setPayee] = useState('');
  const [payeeRole, setPayeeRole] = useState('');
  const [department, setDepartment] = useState('Administration');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash');
  const [status, setStatus] = useState<ExpenseStatus>('Approved & Paid');
  const [approvedBy, setApprovedBy] = useState(school.principalName);
  const [receiptNumber, setReceiptNumber] = useState('');
  const [notes, setNotes] = useState('');

  // 1. Purchases state
  const [itemCategory, setItemCategory] = useState('Stationery & Supplies');
  const [quantity, setQuantity] = useState<number>(1);
  const [unitPrice, setUnitPrice] = useState<number>(0);
  const [supplierName, setSupplierName] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');

  // 2. Travel & Subsistence state
  const [teacherName, setTeacherName] = useState('');
  const [destination, setDestination] = useState('');
  const [purpose, setPurpose] = useState('');
  const [departureDate, setDepartureDate] = useState(new Date().toISOString().slice(0, 10));
  const [returnDate, setReturnDate] = useState(new Date().toISOString().slice(0, 10));
  const [daysCount, setDaysCount] = useState<number>(1);
  const [transportFare, setTransportFare] = useState<number>(0);
  const [subsistencePerDiem, setSubsistencePerDiem] = useState<number>(0);
  const [accommodationCost, setAccommodationCost] = useState<number>(0);
  const [otherAllowance, setOtherAllowance] = useState<number>(0);

  // 3. Meetings state
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState(new Date().toISOString().slice(0, 10));
  const [attendeesCount, setAttendeesCount] = useState<number>(8);
  const [refreshmentCost, setRefreshmentCost] = useState<number>(0);
  const [sittingAllowance, setSittingAllowance] = useState<number>(0);
  const [beneficiaries, setBeneficiaries] = useState('');

  // 4. Salaries state
  const [employeeName, setEmployeeName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [designation, setDesignation] = useState('Teacher');
  const [month, setMonth] = useState('August 2026');
  const [basicSalary, setBasicSalary] = useState<number>(0);
  const [allowances, setAllowances] = useState<number>(0);
  const [deductions, setDeductions] = useState<number>(0);

  // 5. Contract wages state
  const [contractorName, setContractorName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [contractType, setContractType] = useState<'Lump Sum' | 'Daily Rate' | 'Hourly Rate' | 'Piece Rate'>('Lump Sum');
  const [daysOrHoursWorked, setDaysOrHoursWorked] = useState<number>(1);
  const [ratePerUnit, setRatePerUnit] = useState<number>(0);
  const [jobLocation, setJobLocation] = useState('Main Campus');
  const [supervisedBy, setSupervisedBy] = useState('Estate Dept');
  const [isJobCompleted, setIsJobCompleted] = useState<boolean>(true);

  // Initialize or populate form
  useEffect(() => {
    if (editingItem) {
      setCategory(editingItem.category);
      setVoucherNumber(editingItem.voucherNumber);
      setTitle(editingItem.title);
      setDescription(editingItem.description || '');
      setAmount(editingItem.amount);
      setDate(editingItem.date);
      setPayee(editingItem.payee);
      setPayeeRole(editingItem.payeeRole || '');
      setDepartment(editingItem.department || 'Administration');
      setPaymentMethod(editingItem.paymentMethod);
      setStatus(editingItem.status);
      setApprovedBy(editingItem.approvedBy || school.principalName);
      setReceiptNumber(editingItem.receiptNumber || '');
      setNotes(editingItem.notes || '');

      if (editingItem.purchaseDetails) {
        setItemCategory(editingItem.purchaseDetails.itemCategory || 'Stationery & Supplies');
        setQuantity(editingItem.purchaseDetails.quantity || 1);
        setUnitPrice(editingItem.purchaseDetails.unitPrice || 0);
        setSupplierName(editingItem.purchaseDetails.supplierName || '');
        setInvoiceNumber(editingItem.purchaseDetails.invoiceNumber || '');
      }

      if (editingItem.travelDetails) {
        setTeacherName(editingItem.travelDetails.teacherName || '');
        setDestination(editingItem.travelDetails.destination || '');
        setPurpose(editingItem.travelDetails.purpose || '');
        setDepartureDate(editingItem.travelDetails.departureDate || editingItem.date);
        setReturnDate(editingItem.travelDetails.returnDate || editingItem.date);
        setDaysCount(editingItem.travelDetails.daysCount || 1);
        setTransportFare(editingItem.travelDetails.transportFare || 0);
        setSubsistencePerDiem(editingItem.travelDetails.subsistencePerDiem || 0);
        setAccommodationCost(editingItem.travelDetails.accommodationCost || 0);
        setOtherAllowance(editingItem.travelDetails.otherAllowance || 0);
      }

      if (editingItem.meetingDetails) {
        setMeetingTitle(editingItem.meetingDetails.meetingTitle || '');
        setMeetingDate(editingItem.meetingDetails.meetingDate || editingItem.date);
        setAttendeesCount(editingItem.meetingDetails.attendeesCount || 8);
        setRefreshmentCost(editingItem.meetingDetails.refreshmentCost || 0);
        setSittingAllowance(editingItem.meetingDetails.sittingAllowance || 0);
        setBeneficiaries(editingItem.meetingDetails.beneficiaries || '');
      }

      if (editingItem.salaryDetails) {
        setEmployeeName(editingItem.salaryDetails.employeeName || '');
        setEmployeeId(editingItem.salaryDetails.employeeId || '');
        setDesignation(editingItem.salaryDetails.designation || 'Teacher');
        setMonth(editingItem.salaryDetails.month || 'August 2026');
        setBasicSalary(editingItem.salaryDetails.basicSalary || 0);
        setAllowances(editingItem.salaryDetails.allowances || 0);
        setDeductions(editingItem.salaryDetails.deductions || 0);
      }

      if (editingItem.contractDetails) {
        setContractorName(editingItem.contractDetails.contractorName || '');
        setJobTitle(editingItem.contractDetails.jobTitle || '');
        setContractType(editingItem.contractDetails.contractType || 'Lump Sum');
        setDaysOrHoursWorked(editingItem.contractDetails.daysOrHoursWorked || 1);
        setRatePerUnit(editingItem.contractDetails.ratePerUnit || 0);
        setJobLocation(editingItem.contractDetails.jobLocation || 'Main Campus');
        setSupervisedBy(editingItem.contractDetails.supervisedBy || 'Estate Dept');
        setIsJobCompleted(editingItem.contractDetails.isJobCompleted ?? true);
      }
    } else {
      // New item defaults
      const initialCat: ExpenseCategory = 'purchases';
      setCategory(initialCat);
      setVoucherNumber(generateVoucherNumber(initialCat, totalExpensesCount));
      setTitle('');
      setDescription('');
      setAmount(0);
      setDate(new Date().toISOString().slice(0, 10));
      setPayee('');
      setPayeeRole('');
      setDepartment('Administration');
      setPaymentMethod('Cash');
      setStatus('Approved & Paid');
      setApprovedBy(school.principalName);
      setReceiptNumber('');
      setNotes('');

      // Reset specifics
      setItemCategory('Stationery & Supplies');
      setQuantity(1);
      setUnitPrice(0);
      setSupplierName('');
      setInvoiceNumber('');

      setTeacherName('');
      setDestination('');
      setPurpose('');
      setDepartureDate(new Date().toISOString().slice(0, 10));
      setReturnDate(new Date().toISOString().slice(0, 10));
      setDaysCount(1);
      setTransportFare(0);
      setSubsistencePerDiem(0);
      setAccommodationCost(0);
      setOtherAllowance(0);

      setMeetingTitle('');
      setMeetingDate(new Date().toISOString().slice(0, 10));
      setAttendeesCount(8);
      setRefreshmentCost(0);
      setSittingAllowance(0);
      setBeneficiaries('');

      setEmployeeName('');
      setEmployeeId('');
      setDesignation('Teacher');
      setMonth(new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }));
      setBasicSalary(0);
      setAllowances(0);
      setDeductions(0);

      setContractorName('');
      setJobTitle('');
      setContractType('Lump Sum');
      setDaysOrHoursWorked(1);
      setRatePerUnit(0);
      setJobLocation('Main Campus');
      setSupervisedBy('Estate Dept');
      setIsJobCompleted(true);
    }
  }, [editingItem, isOpen, totalExpensesCount, school]);

  // When changing category on a new item, update voucher prefix
  const handleCategoryChange = (newCat: ExpenseCategory) => {
    setCategory(newCat);
    if (!editingItem) {
      setVoucherNumber(generateVoucherNumber(newCat, totalExpensesCount));
    }
  };

  // Auto-calculation helpers
  const autoSumTravel = () => {
    const total = (Number(transportFare) || 0) + (Number(subsistencePerDiem) || 0) + (Number(accommodationCost) || 0) + (Number(otherAllowance) || 0);
    setAmount(total);
  };

  const autoSumMeeting = () => {
    const total = (Number(refreshmentCost) || 0) + (Number(sittingAllowance) || 0);
    setAmount(total);
  };

  const autoSumSalary = () => {
    const net = (Number(basicSalary) || 0) + (Number(allowances) || 0) - (Number(deductions) || 0);
    setAmount(Math.max(0, net));
  };

  const autoSumContract = () => {
    if (contractType === 'Lump Sum') {
      if (ratePerUnit > 0) setAmount(ratePerUnit);
    } else {
      const total = (Number(daysOrHoursWorked) || 1) * (Number(ratePerUnit) || 0);
      setAmount(total);
    }
  };

  const autoSumPurchases = () => {
    if (quantity > 0 && unitPrice > 0) {
      setAmount(quantity * unitPrice);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Please provide a title or purpose for this expense.');
      return;
    }
    if (!payee.trim()) {
      alert('Please provide the payee / recipient name.');
      return;
    }
    if (amount <= 0) {
      alert('Please enter a valid expense amount greater than 0.');
      return;
    }

    const expenseItem: ExpenseItem = {
      id: editingItem ? editingItem.id : `exp-${Date.now()}`,
      voucherNumber: voucherNumber || generateVoucherNumber(category, totalExpensesCount),
      category,
      title: title.trim(),
      description: description.trim(),
      amount: Number(amount),
      date,
      payee: payee.trim(),
      payeeRole: payeeRole.trim(),
      paymentMethod,
      status,
      department,
      approvedBy: approvedBy.trim() || school.principalName,
      receiptNumber: receiptNumber.trim(),
      notes: notes.trim(),
      createdAt: editingItem ? editingItem.createdAt : new Date().toISOString(),
    };

    // Attach specific structures
    if (category === 'purchases') {
      expenseItem.purchaseDetails = {
        itemCategory,
        quantity: Number(quantity) || 1,
        unitPrice: Number(unitPrice) || 0,
        supplierName: supplierName.trim(),
        invoiceNumber: invoiceNumber.trim(),
      };
    } else if (category === 'travel_subsistence') {
      expenseItem.travelDetails = {
        teacherName: teacherName.trim() || payee.trim(),
        destination: destination.trim(),
        purpose: purpose.trim() || title.trim(),
        departureDate,
        returnDate,
        daysCount: Number(daysCount) || 1,
        transportFare: Number(transportFare) || 0,
        subsistencePerDiem: Number(subsistencePerDiem) || 0,
        accommodationCost: Number(accommodationCost) || 0,
        otherAllowance: Number(otherAllowance) || 0,
      };
    } else if (category === 'meetings_refreshments') {
      expenseItem.meetingDetails = {
        meetingTitle: meetingTitle.trim() || title.trim(),
        meetingDate,
        attendeesCount: Number(attendeesCount) || 1,
        refreshmentCost: Number(refreshmentCost) || 0,
        sittingAllowance: Number(sittingAllowance) || 0,
        beneficiaries: beneficiaries.trim(),
      };
    } else if (category === 'salaries') {
      expenseItem.salaryDetails = {
        employeeName: employeeName.trim() || payee.trim(),
        employeeId: employeeId.trim(),
        designation: designation.trim() || payeeRole.trim(),
        month: month.trim(),
        basicSalary: Number(basicSalary) || 0,
        allowances: Number(allowances) || 0,
        deductions: Number(deductions) || 0,
        netSalary: Number(amount),
      };
    } else if (category === 'contract_wages') {
      expenseItem.contractDetails = {
        contractorName: contractorName.trim() || payee.trim(),
        jobTitle: jobTitle.trim() || title.trim(),
        contractType,
        daysOrHoursWorked: Number(daysOrHoursWorked) || 1,
        ratePerUnit: Number(ratePerUnit) || Number(amount),
        jobLocation: jobLocation.trim(),
        supervisedBy: supervisedBy.trim(),
        isJobCompleted,
      };
    }

    onSave(expenseItem);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold flex items-center gap-2">
              {editingItem ? 'Edit Expense Record' : 'Record New School Expense'}
            </h2>
            <p className="text-xs text-slate-300">
              {voucherNumber} • {school.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700">
          
          {/* Step 1: Select Category */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              Select Expense Classification Category *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 'purchases', label: 'Purchases & Supplies', icon: ShoppingBag, color: 'hover:border-emerald-400' },
                { id: 'travel_subsistence', label: 'Teacher T&S', icon: Car, color: 'hover:border-blue-400' },
                { id: 'meetings_refreshments', label: 'Meetings & Allowances', icon: Coffee, color: 'hover:border-amber-400' },
                { id: 'salaries', label: 'Staff Salaries', icon: Briefcase, color: 'hover:border-purple-400' },
                { id: 'contract_wages', label: 'Contract Wages', icon: Hammer, color: 'hover:border-rose-400' },
              ].map((c) => {
                const Icon = c.icon;
                const isSelected = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCategoryChange(c.id as ExpenseCategory)}
                    className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : `bg-slate-50 text-slate-700 border-slate-200 ${c.color}`
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-1.5 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span className="font-semibold text-[11px] leading-tight">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Category-Specific Dynamic Subforms */}

          {/* 1. PURCHASES SPECIFICS */}
          {category === 'purchases' && (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-900 text-xs flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5 text-emerald-700" />
                  School Purchase & Supplies Details
                </span>
                <button
                  type="button"
                  onClick={autoSumPurchases}
                  className="text-[11px] text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-emerald-300"
                >
                  <Calculator className="w-3 h-3" /> Auto-calculate Total Amount
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Item Classification</label>
                  <select
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Stationery & Supplies">Stationery & Supplies</option>
                    <option value="Lab Equipment & Consumables">Lab Equipment & Chemicals</option>
                    <option value="Textbooks & Library">Textbooks & Library</option>
                    <option value="Food & Dining Supplies">Canteen & Groceries</option>
                    <option value="Sports & PE Equipment">Sports & PE Equipment</option>
                    <option value="Building & Maintenance Materials">Building Materials / Paint</option>
                    <option value="IT, Computers & Internet">IT, Computer & Hardware</option>
                    <option value="Cleaning & Sanitation">Cleaning & Sanitation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Unit Price ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Supplier / Vendor Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Scientific Supplies Ltd"
                    value={supplierName}
                    onChange={(e) => {
                      setSupplierName(e.target.value);
                      if (!payee) setPayee(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Invoice / Receipt No</label>
                  <input
                    type="text"
                    placeholder="e.g. INV-99214"
                    value={invoiceNumber}
                    onChange={(e) => {
                      setInvoiceNumber(e.target.value);
                      if (!receiptNumber) setReceiptNumber(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 2. TRAVEL & SUBSISTENCE SPECIFICS */}
          {category === 'travel_subsistence' && (
            <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-blue-900 text-xs flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-blue-700" />
                  Teacher Travel & Subsistence (T&S) Breakdown
                </span>
                <button
                  type="button"
                  onClick={autoSumTravel}
                  className="text-[11px] text-blue-700 hover:text-blue-800 font-semibold flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-blue-300"
                >
                  <Calculator className="w-3 h-3" /> Auto-calculate Total T&S
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Teacher(s) / Staff Traveling</label>
                  <input
                    type="text"
                    placeholder="e.g. Mr. David Mthembu"
                    value={teacherName}
                    onChange={(e) => {
                      setTeacherName(e.target.value);
                      if (!payee) setPayee(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Destination</label>
                  <input
                    type="text"
                    placeholder="e.g. Capital City Olympiad Centre"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Travel Purpose / Mission</label>
                  <input
                    type="text"
                    placeholder="e.g. Cambridge Exam Marking / Science Fair"
                    value={purpose}
                    onChange={(e) => {
                      setPurpose(e.target.value);
                      if (!title) setTitle(`T&S: ${e.target.value}`);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Departure Date</label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Return Date</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Days Count</label>
                  <input
                    type="number"
                    min="1"
                    value={daysCount}
                    onChange={(e) => setDaysCount(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Transport / Fuel Fare ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={transportFare}
                    onChange={(e) => setTransportFare(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Daily Per Diem / Meals ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={subsistencePerDiem}
                    onChange={(e) => setSubsistencePerDiem(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Hotel / Accommodation ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={accommodationCost}
                    onChange={(e) => setAccommodationCost(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Incidentals / Other ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={otherAllowance}
                    onChange={(e) => setOtherAllowance(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. MEETINGS & REFRESHMENTS SPECIFICS */}
          {category === 'meetings_refreshments' && (
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-900 text-xs flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5 text-amber-700" />
                  Meeting Refreshments & Worker Allowances
                </span>
                <button
                  type="button"
                  onClick={autoSumMeeting}
                  className="text-[11px] text-amber-700 hover:text-amber-800 font-semibold flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-amber-300"
                >
                  <Calculator className="w-3 h-3" /> Auto-calculate Total Cost
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Meeting Body / Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Board of Governors Q2 Review"
                    value={meetingTitle}
                    onChange={(e) => {
                      setMeetingTitle(e.target.value);
                      if (!title) setTitle(`Meeting: ${e.target.value}`);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Meeting Date</label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Attendees Count</label>
                  <input
                    type="number"
                    min="1"
                    value={attendeesCount}
                    onChange={(e) => setAttendeesCount(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Catering & Refreshments Cost ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={refreshmentCost}
                    onChange={(e) => setRefreshmentCost(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Sitting / Worker Allowances ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={sittingAllowance}
                    onChange={(e) => setSittingAllowance(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Worker / Member Beneficiary Names & Notes
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10 external trustees + 4 support workers for evening hall preparation"
                  value={beneficiaries}
                  onChange={(e) => setBeneficiaries(e.target.value)}
                  className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>
          )}

          {/* 4. SALARIES SPECIFICS */}
          {category === 'salaries' && (
            <div className="bg-purple-50/70 border border-purple-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-purple-900 text-xs flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-purple-700" />
                  Staff Salary & Payroll Details
                </span>
                <button
                  type="button"
                  onClick={autoSumSalary}
                  className="text-[11px] text-purple-700 hover:text-purple-800 font-semibold flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-purple-300"
                >
                  <Calculator className="w-3 h-3" /> Auto-calculate Net Salary
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Employee / Group Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Science Faculty Staff or Mr. John Moyo"
                    value={employeeName}
                    onChange={(e) => {
                      setEmployeeName(e.target.value);
                      if (!payee) setPayee(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Staff / Payroll ID</label>
                  <input
                    type="text"
                    placeholder="e.g. TCH-0482"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Designation / Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Senior Math Teacher / Security Head"
                    value={designation}
                    onChange={(e) => {
                      setDesignation(e.target.value);
                      if (!payeeRole) setPayeeRole(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Pay Period / Month</label>
                  <input
                    type="text"
                    placeholder="e.g. August 2026"
                    value={month}
                    onChange={(e) => {
                      setMonth(e.target.value);
                      if (!title) setTitle(`Salary: ${employeeName || 'Staff'} (${e.target.value})`);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Basic Salary ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={basicSalary}
                    onChange={(e) => setBasicSalary(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Allowances ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={allowances}
                    onChange={(e) => setAllowances(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Deductions & Tax ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={deductions}
                    onChange={(e) => setDeductions(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 5. CONTRACT WAGES SPECIFICS */}
          {category === 'contract_wages' && (
            <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-900 text-xs flex items-center gap-1.5">
                  <Hammer className="w-3.5 h-3.5 text-rose-700" />
                  Contract Job & Casual Wage Specification
                </span>
                <button
                  type="button"
                  onClick={autoSumContract}
                  className="text-[11px] text-rose-700 hover:text-rose-800 font-semibold flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-rose-300"
                >
                  <Calculator className="w-3 h-3" /> Calculate Contract Wage
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Contractor / Worker Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Samuel Ndlovu"
                    value={contractorName}
                    onChange={(e) => {
                      setContractorName(e.target.value);
                      if (!payee) setPayee(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Job Description / Scope</label>
                  <input
                    type="text"
                    placeholder="e.g. Classroom Block C Roof Leak Repair"
                    value={jobTitle}
                    onChange={(e) => {
                      setJobTitle(e.target.value);
                      if (!title) setTitle(e.target.value);
                    }}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Contract Type</label>
                  <select
                    value={contractType}
                    onChange={(e) => setContractType(e.target.value as any)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Lump Sum">Lump Sum Project</option>
                    <option value="Daily Rate">Daily Wage Rate</option>
                    <option value="Hourly Rate">Hourly Wage Rate</option>
                    <option value="Piece Rate">Piece Rate Task</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {contractType === 'Daily Rate' ? 'Days Worked' : contractType === 'Hourly Rate' ? 'Hours Worked' : 'Units/Quantity'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={daysOrHoursWorked}
                    onChange={(e) => setDaysOrHoursWorked(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Rate per Unit / Lump Sum ({school.currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={ratePerUnit}
                    onChange={(e) => setRatePerUnit(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Campus Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Science Wing Block A"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">Supervised / Inspected By</label>
                  <input
                    type="text"
                    placeholder="e.g. Estate Dept Officer"
                    value={supervisedBy}
                    onChange={(e) => setSupervisedBy(e.target.value)}
                    className="w-full p-2 bg-white border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Core Transaction Details */}
          <div className="border-t border-slate-200 pt-4 space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Expense Title / Purpose *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chemistry Lab Reagents Purchase or August Payroll"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Total Disbursed Amount ({school.currencySymbol}) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  value={amount || ''}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Payee / Recipient Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Supplies or Mr. David Mthembu"
                  value={payee}
                  onChange={(e) => setPayee(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Payee Designation / Role
                </label>
                <input
                  type="text"
                  placeholder="e.g. Senior Teacher, Contractor, Vendor"
                  value={payeeRole}
                  onChange={(e) => setPayeeRole(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Date of Payment *
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Department / Unit
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                >
                  <option value="Cash">Cash</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Mobile Money">Mobile Money</option>
                  <option value="Credit/Debit Card">Card</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ExpenseStatus)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                >
                  <option value="Approved & Paid">Approved & Paid</option>
                  <option value="Pending Approval">Pending Approval</option>
                  <option value="Draft">Draft</option>
                  <option value="Reimbursed">Reimbursed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Receipt / Invoice Ref
                </label>
                <input
                  type="text"
                  placeholder="e.g. RCT-88492"
                  value={receiptNumber}
                  onChange={(e) => setReceiptNumber(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Detailed Narrative / Purpose Description
              </label>
              <textarea
                rows={2}
                placeholder="Provide complete breakdown, justification, or items list for financial records..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Authorized / Approved By
                </label>
                <input
                  type="text"
                  value={approvedBy}
                  onChange={(e) => setApprovedBy(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Internal Audit / Bursar Notes
                </label>
                <input
                  type="text"
                  placeholder="e.g. Verified against original receipt by Bursar"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Check className="w-4 h-4" />
              {editingItem ? 'Save Changes' : 'Record Expense Voucher'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
