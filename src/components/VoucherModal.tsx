import React from 'react';
import { ExpenseItem, SchoolProfile } from '../types';
import { formatCurrency, formatDate, getCategoryLabel, getStatusBadgeStyle } from '../utils/formatters';
import { generateSingleVoucherPDF } from '../utils/pdfGenerator';
import { X, Printer, Download, Building2, CheckCircle2 } from 'lucide-react';

interface VoucherModalProps {
  item: ExpenseItem | null;
  school: SchoolProfile;
  onClose: () => void;
}

export const VoucherModal: React.FC<VoucherModalProps> = ({ item, school, onClose }) => {
  if (!item) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    generateSingleVoucherPDF(item, school);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Control Bar (Hidden on print) */}
        <div className="px-6 py-3.5 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Printer className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-sm">Payment Disbursement Voucher</span>
            <span className="text-xs text-slate-400 font-mono">({item.voucherNumber})</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-print-voucher-browser"
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Browser Print</span>
            </button>

            <button
              id="btn-download-voucher-pdf"
              onClick={handleDownloadPDF}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Voucher</span>
            </button>

            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Voucher Printable Canvas */}
        <div id="printable-voucher-content" className="p-8 overflow-y-auto print:p-0 space-y-6 text-slate-800">
          
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 uppercase">
                  {school.name}
                </h1>
                <p className="text-xs text-slate-600 font-medium">{school.motto}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {school.address} • Tel: {school.phone} • {school.email}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Official Payment Voucher</div>
              <div className="text-base font-black text-rose-600 font-mono">{item.voucherNumber}</div>
              <div className="text-xs text-slate-600">Date: <strong>{formatDate(item.date)}</strong></div>
            </div>
          </div>

          {/* Key-Value Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Category</span>
              <span className="font-bold text-slate-800">{getCategoryLabel(item.category)}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Payee / Beneficiary</span>
              <span className="font-bold text-slate-800">{item.payee}</span>
              {item.payeeRole && <span className="text-slate-500 block text-[11px]">({item.payeeRole})</span>}
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Department</span>
              <span className="font-bold text-slate-800">{item.department || 'General'}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Payment Method</span>
              <span className="font-bold text-slate-800">{item.paymentMethod}</span>
              {item.receiptNumber && <span className="text-slate-500 block text-[10px] font-mono">Ref: {item.receiptNumber}</span>}
            </div>
          </div>

          {/* Main Title & Description */}
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900">Purpose / Expense Title</h3>
            <p className="text-xs text-slate-700 bg-slate-50/70 p-3 rounded-lg border border-slate-200 leading-relaxed font-medium">
              {item.title}
            </p>
            {item.description && (
              <p className="text-xs text-slate-600 leading-relaxed pl-1 pt-1">
                {item.description}
              </p>
            )}
          </div>

          {/* Category Specific Detailed Breakdown */}
          {item.category === 'purchases' && item.purchaseDetails && (
            <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
              <div className="bg-slate-100 px-3.5 py-2 font-bold text-slate-700 border-b border-slate-200">
                Purchase Order & Invoicing Breakdown
              </div>
              <div className="p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white">
                <div>
                  <span className="text-slate-400 block text-[10px]">Classification</span>
                  <span className="font-semibold">{item.purchaseDetails.itemCategory}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Quantity</span>
                  <span className="font-semibold">{item.purchaseDetails.quantity}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Unit Price</span>
                  <span className="font-semibold">{formatCurrency(item.purchaseDetails.unitPrice || 0, school.currencySymbol, school.currency)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Supplier & Invoice</span>
                  <span className="font-semibold">{item.purchaseDetails.supplierName || '—'} ({item.purchaseDetails.invoiceNumber || 'N/A'})</span>
                </div>
              </div>
            </div>
          )}

          {item.category === 'travel_subsistence' && item.travelDetails && (
            <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
              <div className="bg-slate-100 px-3.5 py-2 font-bold text-slate-700 border-b border-slate-200">
                Teacher Travel & Subsistence (T&S) Schedule
              </div>
              <table className="w-full text-left">
                <tbody className="divide-y divide-slate-200">
                  <tr className="bg-white">
                    <td className="p-2.5 font-semibold text-slate-600 w-1/3">Destination & Purpose</td>
                    <td className="p-2.5">{item.travelDetails.destination} — {item.travelDetails.purpose}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="p-2.5 font-semibold text-slate-600">Travel Period & Days</td>
                    <td className="p-2.5">{formatDate(item.travelDetails.departureDate)} to {formatDate(item.travelDetails.returnDate)} ({item.travelDetails.daysCount} Days)</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-2.5 font-semibold text-slate-600">Transport & Transit Fare</td>
                    <td className="p-2.5 font-bold">{formatCurrency(item.travelDetails.transportFare, school.currencySymbol, school.currency)}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="p-2.5 font-semibold text-slate-600">Subsistence / Meal Per Diem</td>
                    <td className="p-2.5 font-bold">{formatCurrency(item.travelDetails.subsistencePerDiem, school.currencySymbol, school.currency)}</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-2.5 font-semibold text-slate-600">Lodging & Accommodation</td>
                    <td className="p-2.5 font-bold">{formatCurrency(item.travelDetails.accommodationCost, school.currencySymbol, school.currency)}</td>
                  </tr>
                  {item.travelDetails.otherAllowance ? (
                    <tr className="bg-slate-50/50">
                      <td className="p-2.5 font-semibold text-slate-600">Other Travel Allowances</td>
                      <td className="p-2.5 font-bold">{formatCurrency(item.travelDetails.otherAllowance, school.currencySymbol, school.currency)}</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          )}

          {item.category === 'meetings_refreshments' && item.meetingDetails && (
            <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
              <div className="bg-slate-100 px-3.5 py-2 font-bold text-slate-700 border-b border-slate-200">
                Meeting Catering & Sitting Allowances Schedule
              </div>
              <table className="w-full text-left">
                <tbody className="divide-y divide-slate-200">
                  <tr className="bg-white">
                    <td className="p-2.5 font-semibold text-slate-600 w-1/3">Meeting Title & Date</td>
                    <td className="p-2.5">{item.meetingDetails.meetingTitle} ({formatDate(item.meetingDetails.meetingDate)})</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="p-2.5 font-semibold text-slate-600">Participants Count</td>
                    <td className="p-2.5">{item.meetingDetails.attendeesCount} attendees / members</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="p-2.5 font-semibold text-slate-600">Catering & Refreshments</td>
                    <td className="p-2.5 font-bold">{formatCurrency(item.meetingDetails.refreshmentCost, school.currencySymbol, school.currency)}</td>
                  </tr>
                  <tr className="bg-slate-50/50">
                    <td className="p-2.5 font-semibold text-slate-600">Sitting & Worker Allowances</td>
                    <td className="p-2.5 font-bold">{formatCurrency(item.meetingDetails.sittingAllowance, school.currencySymbol, school.currency)}</td>
                  </tr>
                  {item.meetingDetails.beneficiaries && (
                    <tr className="bg-white">
                      <td className="p-2.5 font-semibold text-slate-600">Beneficiary Notes</td>
                      <td className="p-2.5 italic text-slate-600">{item.meetingDetails.beneficiaries}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {item.category === 'salaries' && item.salaryDetails && (
            <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
              <div className="bg-slate-100 px-3.5 py-2 font-bold text-slate-700 border-b border-slate-200">
                Salary & Payroll Specification
              </div>
              <div className="p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white">
                <div>
                  <span className="text-slate-400 block text-[10px]">Staff Name & ID</span>
                  <span className="font-semibold">{item.salaryDetails.employeeName} ({item.salaryDetails.employeeId})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Month & Role</span>
                  <span className="font-semibold">{item.salaryDetails.month} — {item.salaryDetails.designation}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Basic Pay + Allowances</span>
                  <span className="font-semibold">
                    {formatCurrency(item.salaryDetails.basicSalary, school.currencySymbol, school.currency)} + {formatCurrency(item.salaryDetails.allowances, school.currencySymbol, school.currency)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Taxes & Deductions</span>
                  <span className="font-semibold text-rose-600">
                    -{formatCurrency(item.salaryDetails.deductions, school.currencySymbol, school.currency)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {item.category === 'contract_wages' && item.contractDetails && (
            <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
              <div className="bg-slate-100 px-3.5 py-2 font-bold text-slate-700 border-b border-slate-200">
                Contract Job & Casual Wage Specification
              </div>
              <div className="p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white">
                <div>
                  <span className="text-slate-400 block text-[10px]">Contractor</span>
                  <span className="font-semibold">{item.contractDetails.contractorName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Scope & Location</span>
                  <span className="font-semibold">{item.contractDetails.jobTitle} ({item.contractDetails.jobLocation || 'Campus'})</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Contract Basis</span>
                  <span className="font-semibold">
                    {item.contractDetails.contractType}: {item.contractDetails.daysOrHoursWorked || 1} units @ {formatCurrency(item.contractDetails.ratePerUnit || item.amount, school.currencySymbol, school.currency)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Supervision & Status</span>
                  <span className="font-semibold">
                    {item.contractDetails.supervisedBy} ({item.contractDetails.isJobCompleted ? 'Completed' : 'Ongoing'})
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Grand Total Highlight */}
          <div className="bg-slate-900 text-white p-4 rounded-xl flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Total Amount Disbursed:
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
              {formatCurrency(item.amount, school.currencySymbol, school.currency)}
            </span>
          </div>

          {/* Authorizations & Signatures */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            {/* Payee */}
            <div className="space-y-1.5">
              <div className="h-10 border-b border-slate-300 flex items-end pb-1 font-signature text-slate-700 italic">
                {item.payee}
              </div>
              <div className="font-bold text-slate-800">Received By (Payee Signature)</div>
              <div className="text-[11px] text-slate-500">Date: {formatDate(item.date)}</div>
            </div>

            {/* Bursar */}
            <div className="space-y-1.5">
              <div className="h-10 border-b border-slate-300 flex items-end pb-1 text-slate-700 font-medium">
                {school.bursarName}
              </div>
              <div className="font-bold text-slate-800">Disbursed By (Bursar)</div>
              <div className="text-[11px] text-slate-500">Finance & Accounts Office</div>
            </div>

            {/* Principal with Stamp Box */}
            <div className="space-y-1.5 relative">
              <div className="h-10 border-b border-slate-300 flex items-end pb-1 text-slate-700 font-medium">
                {item.approvedBy || school.principalName}
              </div>
              <div className="font-bold text-slate-800">Authorized By (Principal)</div>
              <div className="text-[11px] text-slate-500">Head of Institution</div>

              {/* Stamp Placeholder */}
              <div className="mt-2 border-2 border-dashed border-slate-300 rounded-lg p-2 text-center text-[10px] text-slate-400 italic">
                Official School Seal / Stamp
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="text-center text-[10px] text-slate-400 pt-3 border-t border-slate-100">
            Official Financial Disbursement Record • {school.name} Accounting System • Printed on {new Date().toLocaleDateString()}
          </div>

        </div>

      </div>
    </div>
  );
};
