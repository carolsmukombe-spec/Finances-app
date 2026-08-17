import React, { useState } from 'react';
import { ExpenseItem, SchoolProfile } from '../types';
import { 
  formatCurrency, 
  formatDate, 
  getCategoryLabel, 
  getCategoryBadgeStyle, 
  getStatusBadgeStyle 
} from '../utils/formatters';
import { 
  FileText, 
  Edit3, 
  Trash2, 
  Copy, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  Car,
  Coffee,
  Briefcase,
  Hammer,
  ShoppingBag,
  CheckCircle2,
  Clock,
  Printer
} from 'lucide-react';

interface ExpenseListProps {
  expenses: ExpenseItem[];
  school: SchoolProfile;
  onViewVoucher: (item: ExpenseItem) => void;
  onEdit: (item: ExpenseItem) => void;
  onDelete: (id: string) => void;
  onDuplicate: (item: ExpenseItem) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({
  expenses,
  school,
  onViewVoucher,
  onEdit,
  onDelete,
  onDuplicate,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (expenses.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center shadow-xs">
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
          <FileText className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-800">No expense records found</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
          No transactions match your current category or search filters. Try adjusting filters or record a new expense.
        </p>
      </div>
    );
  }

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'purchases':
        return ShoppingBag;
      case 'travel_subsistence':
        return Car;
      case 'meetings_refreshments':
        return Coffee;
      case 'salaries':
        return Briefcase;
      case 'contract_wages':
        return Hammer;
      default:
        return FileText;
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4 w-12 text-center">#</th>
              <th className="py-3 px-3">Date & Voucher</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-4">Title & Context</th>
              <th className="py-3 px-3">Payee / Recipient</th>
              <th className="py-3 px-3">Payment</th>
              <th className="py-3 px-4 text-right">Amount</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {expenses.map((item, idx) => {
              const badge = getCategoryBadgeStyle(item.category);
              const CategoryIcon = getCategoryIcon(item.category);
              const isExpanded = expandedId === item.id;

              return (
                <React.Fragment key={item.id}>
                  <tr 
                    className={`hover:bg-slate-50/70 transition-colors ${
                      isExpanded ? 'bg-slate-50/90' : ''
                    }`}
                  >
                    {/* Index / Expand toggle */}
                    <td className="py-3 px-4 text-center text-slate-400 font-mono text-[11px]">
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="p-1 hover:bg-slate-200 rounded text-slate-500"
                        title="Toggle extra details"
                      >
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </td>

                    {/* Date & Voucher */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-semibold text-slate-800">{formatDate(item.date)}</div>
                      <div className="font-mono text-[10px] text-slate-500">{item.voucherNumber}</div>
                    </td>

                    {/* Category Badge */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${badge.bg}`}>
                        <CategoryIcon className="w-3 h-3" />
                        {getCategoryLabel(item.category)}
                      </span>
                    </td>

                    {/* Title & Department */}
                    <td className="py-3 px-4 max-w-xs">
                      <div className="font-semibold text-slate-900 line-clamp-1">{item.title}</div>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-500">
                        {item.department && (
                          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded text-[10px] font-medium">
                            {item.department}
                          </span>
                        )}
                        {item.status && (
                          <span className={`px-1.5 py-0.2 rounded text-[10px] font-medium border ${getStatusBadgeStyle(item.status)}`}>
                            {item.status}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Payee / Recipient */}
                    <td className="py-3 px-3">
                      <div className="font-medium text-slate-800 truncate max-w-[160px]">{item.payee}</div>
                      {item.payeeRole && (
                        <div className="text-[10px] text-slate-400 truncate max-w-[160px]">{item.payeeRole}</div>
                      )}
                    </td>

                    {/* Payment Method */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-medium text-slate-700">{item.paymentMethod}</div>
                      {item.receiptNumber && (
                        <div className="text-[10px] text-slate-400 font-mono">Ref: {item.receiptNumber}</div>
                      )}
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="font-bold text-slate-900 text-sm">
                        {formatCurrency(item.amount, school.currencySymbol, school.currency)}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          id={`btn-view-voucher-${item.id}`}
                          onClick={() => onViewVoucher(item)}
                          className="p-1.5 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Print / View Payment Voucher"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`btn-edit-expense-${item.id}`}
                          onClick={() => onEdit(item)}
                          className="p-1.5 text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Record"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`btn-duplicate-expense-${item.id}`}
                          onClick={() => onDuplicate(item)}
                          className="p-1.5 text-slate-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors"
                          title="Duplicate Record"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`btn-delete-expense-${item.id}`}
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${item.voucherNumber} (${item.title})?`)) {
                              onDelete(item.id);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>

                  {/* Expanded detail row */}
                  {isExpanded && (
                    <tr className="bg-slate-50/90 border-b border-slate-200">
                      <td colSpan={8} className="p-4 pl-12 text-xs">
                        <div className="bg-white rounded-lg p-3.5 border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                          
                          {/* Left: General & Narrative */}
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                              General Narrative & Details
                            </span>
                            <p className="text-slate-700 leading-relaxed text-xs">
                              {item.description || 'No additional narrative description provided.'}
                            </p>
                            {item.notes && (
                              <p className="text-slate-500 italic text-[11px] mt-2">
                                <strong>Bursar Notes:</strong> {item.notes}
                              </p>
                            )}
                            <div className="mt-2 text-[11px] text-slate-500">
                              <span>Authorized by: <strong>{item.approvedBy || 'School Administration'}</strong></span>
                            </div>
                          </div>

                          {/* Middle: Category specific breakdown */}
                          <div className="md:col-span-2 bg-slate-50 p-3 rounded-md border border-slate-200/80">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                              {getCategoryLabel(item.category)} Itemization
                            </span>

                            {/* 1. Purchases */}
                            {item.category === 'purchases' && item.purchaseDetails && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                                <div>
                                  <span className="text-slate-400 block">Item Classification:</span>
                                  <span className="font-semibold text-slate-700">{item.purchaseDetails.itemCategory}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Quantity & Unit Price:</span>
                                  <span className="font-semibold text-slate-700">
                                    {item.purchaseDetails.quantity || '—'} units @ {formatCurrency(item.purchaseDetails.unitPrice || 0, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Vendor / Supplier:</span>
                                  <span className="font-semibold text-slate-700">{item.purchaseDetails.supplierName || '—'}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Invoice / Receipt Ref:</span>
                                  <span className="font-semibold text-slate-700">{item.purchaseDetails.invoiceNumber || '—'}</span>
                                </div>
                              </div>
                            )}

                            {/* 2. Travel & Subsistence */}
                            {item.category === 'travel_subsistence' && item.travelDetails && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                                <div>
                                  <span className="text-slate-400 block">Destination:</span>
                                  <span className="font-semibold text-slate-700">{item.travelDetails.destination}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Trip Purpose:</span>
                                  <span className="font-semibold text-slate-700">{item.travelDetails.purpose}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Schedule & Duration:</span>
                                  <span className="font-semibold text-slate-700">
                                    {formatDate(item.travelDetails.departureDate)} - {formatDate(item.travelDetails.returnDate)} ({item.travelDetails.daysCount} Days)
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Fare / Per Diem / Hotel:</span>
                                  <span className="font-semibold text-slate-700">
                                    Fare: {formatCurrency(item.travelDetails.transportFare, school.currencySymbol, school.currency)} | Per Diem: {formatCurrency(item.travelDetails.subsistencePerDiem, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* 3. Meetings & Allowances */}
                            {item.category === 'meetings_refreshments' && item.meetingDetails && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                                <div>
                                  <span className="text-slate-400 block">Meeting Agenda:</span>
                                  <span className="font-semibold text-slate-700">{item.meetingDetails.meetingTitle}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Attendees Count:</span>
                                  <span className="font-semibold text-slate-700">{item.meetingDetails.attendeesCount} members</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Refreshments Cost:</span>
                                  <span className="font-semibold text-slate-700">
                                    {formatCurrency(item.meetingDetails.refreshmentCost, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Sitting / Worker Stipends:</span>
                                  <span className="font-semibold text-slate-700">
                                    {formatCurrency(item.meetingDetails.sittingAllowance, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* 4. Salaries */}
                            {item.category === 'salaries' && item.salaryDetails && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                                <div>
                                  <span className="text-slate-400 block">Employee / Group:</span>
                                  <span className="font-semibold text-slate-700">{item.salaryDetails.employeeName} ({item.salaryDetails.employeeId})</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Designation & Month:</span>
                                  <span className="font-semibold text-slate-700">{item.salaryDetails.designation} — {item.salaryDetails.month}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Basic Pay + Allowances:</span>
                                  <span className="font-semibold text-slate-700">
                                    {formatCurrency(item.salaryDetails.basicSalary, school.currencySymbol, school.currency)} + {formatCurrency(item.salaryDetails.allowances, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Tax/Deductions & Net Pay:</span>
                                  <span className="font-semibold text-emerald-700 font-mono">
                                    Net: {formatCurrency(item.salaryDetails.netSalary, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* 5. Contract Wages */}
                            {item.category === 'contract_wages' && item.contractDetails && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                                <div>
                                  <span className="text-slate-400 block">Contractor:</span>
                                  <span className="font-semibold text-slate-700">{item.contractDetails.contractorName}</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Job Scope & Location:</span>
                                  <span className="font-semibold text-slate-700">{item.contractDetails.jobTitle} ({item.contractDetails.jobLocation || 'Campus'})</span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Contract Type:</span>
                                  <span className="font-semibold text-slate-700">
                                    {item.contractDetails.contractType}: {item.contractDetails.daysOrHoursWorked || 1} units @ {formatCurrency(item.contractDetails.ratePerUnit || item.amount, school.currencySymbol, school.currency)}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-slate-400 block">Supervisor & Status:</span>
                                  <span className="font-semibold text-slate-700">
                                    {item.contractDetails.supervisedBy || 'Estate Dept'} ({item.contractDetails.isJobCompleted ? 'Completed' : 'Ongoing'})
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Quick voucher button */}
                            <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex justify-end">
                              <button
                                onClick={() => onViewVoucher(item)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                              >
                                <Printer className="w-3.5 h-3.5" />
                                View Full Printable Payment Voucher
                              </button>
                            </div>
                          </div>

                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
