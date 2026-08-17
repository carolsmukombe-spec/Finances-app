import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ExpenseItem, SchoolProfile, BudgetCategory } from '../types';
import { formatCurrency, formatDate, getCategoryLabel } from './formatters';

// Generate Comprehensive or Filtered Expense PDF Report
export const generateExpenseReportPDF = (
  expenses: ExpenseItem[],
  school: SchoolProfile,
  title = 'School Expenditure & Financial Report',
  dateRangeStr = 'All Records',
  budgets?: BudgetCategory[]
) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();

  // 1. Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(school.name.toUpperCase(), 14, 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225); // slate-300
  doc.text(`${school.motto} | ${school.address} | ${school.phone}`, 14, 18);
  doc.text(`Registration: ${school.taxOrRegistrationNumber} | Academic Term: ${school.currentTerm}`, 14, 24);

  // 2. Report Subheading
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text(title, 14, 37);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`Generated on: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })} | Period: ${dateRangeStr}`, 14, 43);

  // 3. Category Summaries Calculation
  const totalAmount = expenses.reduce((acc, item) => acc + item.amount, 0);

  const catMap: Record<string, { count: number; total: number }> = {
    purchases: { count: 0, total: 0 },
    travel_subsistence: { count: 0, total: 0 },
    meetings_refreshments: { count: 0, total: 0 },
    salaries: { count: 0, total: 0 },
    contract_wages: { count: 0, total: 0 },
  };

  expenses.forEach((e) => {
    if (catMap[e.category]) {
      catMap[e.category].count += 1;
      catMap[e.category].total += e.amount;
    }
  });

  // Summary Table
  const summaryBody = [
    [
      'School Purchases (Supplies, Labs, Books, Food)',
      catMap.purchases.count.toString(),
      formatCurrency(catMap.purchases.total, school.currencySymbol, school.currency),
      totalAmount > 0 ? `${((catMap.purchases.total / totalAmount) * 100).toFixed(1)}%` : '0%',
    ],
    [
      'Teacher Travel & Subsistence (T&S Allowances)',
      catMap.travel_subsistence.count.toString(),
      formatCurrency(catMap.travel_subsistence.total, school.currencySymbol, school.currency),
      totalAmount > 0 ? `${((catMap.travel_subsistence.total / totalAmount) * 100).toFixed(1)}%` : '0%',
    ],
    [
      'Meetings & Worker Allowances (PTA, Board, Staff)',
      catMap.meetings_refreshments.count.toString(),
      formatCurrency(catMap.meetings_refreshments.total, school.currencySymbol, school.currency),
      totalAmount > 0 ? `${((catMap.meetings_refreshments.total / totalAmount) * 100).toFixed(1)}%` : '0%',
    ],
    [
      'Staff Salaries (Faculty, Admin & Support Payroll)',
      catMap.salaries.count.toString(),
      formatCurrency(catMap.salaries.total, school.currencySymbol, school.currency),
      totalAmount > 0 ? `${((catMap.salaries.total / totalAmount) * 100).toFixed(1)}%` : '0%',
    ],
    [
      'Contract Job Wages (Casual Labor, Repairs, Invigilators)',
      catMap.contract_wages.count.toString(),
      formatCurrency(catMap.contract_wages.total, school.currencySymbol, school.currency),
      totalAmount > 0 ? `${((catMap.contract_wages.total / totalAmount) * 100).toFixed(1)}%` : '0%',
    ],
  ];

  autoTable(doc, {
    startY: 48,
    head: [['Expense Category', 'Transactions', 'Subtotal Amount', '% of Total']],
    body: summaryBody,
    foot: [
      [
        'GRAND TOTAL EXPENDITURE',
        expenses.length.toString(),
        formatCurrency(totalAmount, school.currencySymbol, school.currency),
        '100.0%',
      ],
    ],
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.5 },
    footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontStyle: 'bold', fontSize: 9 },
    bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: 14, right: 14 },
  });

  const lastTableY = (doc as any).lastAutoTable.finalY || 100;

  // 4. Detailed Itemized Transaction Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Itemized Expense Ledger', 14, lastTableY + 8);

  const itemizedRows = expenses.map((item, idx) => [
    (idx + 1).toString(),
    formatDate(item.date),
    item.voucherNumber,
    getCategoryLabel(item.category),
    item.title,
    item.payee,
    item.paymentMethod,
    formatCurrency(item.amount, school.currencySymbol, school.currency),
  ]);

  autoTable(doc, {
    startY: lastTableY + 12,
    head: [['#', 'Date', 'Voucher No', 'Category', 'Description / Title', 'Payee / Recipient', 'Method', 'Amount']],
    body: itemizedRows,
    theme: 'striped',
    headStyles: { fillColor: [51, 65, 85], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { fontSize: 7.5, textColor: [15, 23, 42] },
    columnStyles: {
      0: { cellWidth: 8 },
      1: { cellWidth: 18 },
      2: { cellWidth: 26 },
      3: { cellWidth: 26 },
      4: { cellWidth: 46 },
      5: { cellWidth: 32 },
      6: { cellWidth: 18 },
      7: { cellWidth: 20, halign: 'right', fontStyle: 'bold' },
    },
    margin: { left: 14, right: 14 },
  });

  const ledgerFinalY = (doc as any).lastAutoTable.finalY || 200;

  // 5. Signatures Block
  let sigY = ledgerFinalY + 16;
  if (sigY > 250) {
    doc.addPage();
    sigY = 24;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);

  // Bursar signature
  doc.line(14, sigY + 12, 80, sigY + 12);
  doc.text('Prepared By: ' + school.bursarName, 14, sigY + 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('School Bursar / Finance Officer', 14, sigY + 20);
  doc.text('Date: ________________________', 14, sigY + 24);

  // Principal signature
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.line(130, sigY + 12, 196, sigY + 12);
  doc.text('Approved By: ' + school.principalName, 130, sigY + 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Principal / Head of Institution', 130, sigY + 20);
  doc.text('Date: ________________________', 130, sigY + 24);

  // Page Numbers Footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Official Document — ${school.name} Expense Management System | Page ${i} of ${totalPages}`,
      pageWidth / 2,
      290,
      { align: 'center' }
    );
  }

  const fileName = `School_Expense_Report_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
};

// Generate Single Official Payment Voucher / Receipt PDF
export const generateSingleVoucherPDF = (item: ExpenseItem, school: SchoolProfile) => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header Box
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 32, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(school.name.toUpperCase(), 14, 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(`${school.motto} | ${school.address}`, 14, 20);
  doc.text(`Email: ${school.email} | Tel: ${school.phone}`, 14, 25);

  // Voucher Title Box
  doc.setFillColor(241, 245, 249);
  doc.rect(14, 38, pageWidth - 28, 16, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(14, 38, pageWidth - 28, 16, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('OFFICIAL PAYMENT DISBURSEMENT VOUCHER', 18, 46);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(225, 29, 72); // rose-600
  doc.text(item.voucherNumber, pageWidth - 20, 46, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Date of Issue: ${formatDate(item.date)}`, 18, 51);
  doc.text(`Category: ${getCategoryLabel(item.category)}`, pageWidth - 20, 51, { align: 'right' });

  // Voucher Details Key-Value Table
  const voucherDetails = [
    ['Payee / Beneficiary Name:', item.payee, 'Department / Faculty:', item.department || 'General Administration'],
    ['Designation / Payee Role:', item.payeeRole || '—', 'Payment Method:', item.paymentMethod],
    ['Payment Status:', item.status, 'Receipt / Invoice Ref:', item.receiptNumber || 'N/A'],
    ['Expense Title / Purpose:', item.title, 'Authorized By:', item.approvedBy || school.principalName],
  ];

  autoTable(doc, {
    startY: 58,
    head: [],
    body: voucherDetails,
    theme: 'grid',
    bodyStyles: { fontSize: 8.5, textColor: [30, 41, 59] },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 40, fillColor: [248, 250, 252] },
      1: { cellWidth: 55 },
      2: { fontStyle: 'bold', cellWidth: 38, fillColor: [248, 250, 252] },
      3: { cellWidth: 49 },
    },
    margin: { left: 14, right: 14 },
  });

  let currentY = (doc as any).lastAutoTable.finalY + 6;

  // Category Specific Breakdown Table
  if (item.category === 'travel_subsistence' && item.travelDetails) {
    const t = item.travelDetails;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Teacher Travel & Subsistence (T&S) Breakdown', 14, currentY + 2);

    autoTable(doc, {
      startY: currentY + 5,
      head: [['Travel Parameter', 'Details / Allowance Calculation', 'Amount']],
      body: [
        ['Travel Destination & Purpose', `${t.destination} — ${t.purpose}`, '—'],
        ['Travel Schedule', `From: ${formatDate(t.departureDate)} To: ${formatDate(t.returnDate)} (${t.daysCount} Days)`, '—'],
        ['Transport & Transit Fare', 'Fuel vouchers, bus/train tickets, highway toll advances', formatCurrency(t.transportFare, school.currencySymbol, school.currency)],
        ['Subsistence / Meal Per Diem', `${t.daysCount} days approved standard school per diem allowance`, formatCurrency(t.subsistencePerDiem, school.currencySymbol, school.currency)],
        ['Accommodation & Lodging', 'Hotel / Guest lodge approved accommodation', formatCurrency(t.accommodationCost, school.currencySymbol, school.currency)],
        ['Other Contingency / Travel Allowances', 'Incidental and official field allowances', formatCurrency(t.otherAllowance || 0, school.currencySymbol, school.currency)],
      ],
      theme: 'grid',
      headStyles: { fillColor: [51, 65, 85], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 8 },
      margin: { left: 14, right: 14 },
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;
  } else if (item.category === 'meetings_refreshments' && item.meetingDetails) {
    const m = item.meetingDetails;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Meeting & Worker Allowance Schedule', 14, currentY + 2);

    autoTable(doc, {
      startY: currentY + 5,
      head: [['Meeting Component', 'Specification', 'Amount']],
      body: [
        ['Meeting Name & Date', `${m.meetingTitle} (${formatDate(m.meetingDate)})`, '—'],
        ['Attendance Count', `${m.attendeesCount} participants / committee members`, '—'],
        ['Catering & Refreshments', 'Luncheon, tea, bottled water, snacks', formatCurrency(m.refreshmentCost, school.currencySymbol, school.currency)],
        ['Sitting & Worker Allowances', `Stipends distributed to attendees & support staff: ${m.beneficiaries || 'Staff members'}`, formatCurrency(m.sittingAllowance, school.currencySymbol, school.currency)],
      ],
      theme: 'grid',
      headStyles: { fillColor: [51, 65, 85], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 8 },
      margin: { left: 14, right: 14 },
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;
  } else if (item.category === 'salaries' && item.salaryDetails) {
    const s = item.salaryDetails;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Salary & Payroll Breakdown', 14, currentY + 2);

    autoTable(doc, {
      startY: currentY + 5,
      head: [['Payroll Component', 'Notes / Designation', 'Amount']],
      body: [
        ['Staff Member / Group', `${s.employeeName} (ID: ${s.employeeId})`, '—'],
        ['Pay Period / Month', `${s.month} | Role: ${s.designation}`, '—'],
        ['Basic Salary Pay', 'Contracted basic grade remuneration', formatCurrency(s.basicSalary, school.currencySymbol, school.currency)],
        ['Allowances & Overtime', 'Housing, transport, responsibility, subject coordinator', formatCurrency(s.allowances, school.currencySymbol, school.currency)],
        ['Statutory Deductions & Taxes', 'Pension, income tax, staff welfare contribution', `-${formatCurrency(s.deductions, school.currencySymbol, school.currency)}`],
      ],
      theme: 'grid',
      headStyles: { fillColor: [51, 65, 85], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 8 },
      margin: { left: 14, right: 14 },
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;
  } else if (item.category === 'contract_wages' && item.contractDetails) {
    const c = item.contractDetails;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Contract Job & Casual Wage Specification', 14, currentY + 2);

    autoTable(doc, {
      startY: currentY + 5,
      head: [['Contract Parameter', 'Contract Details', 'Amount / Status']],
      body: [
        ['Contractor / Artisan', c.contractorName, '—'],
        ['Job Scope & Location', `${c.jobTitle} (Location: ${c.jobLocation || 'Campus Premises'})`, '—'],
        ['Rate Basis & Duration', `${c.contractType}: ${c.daysOrHoursWorked || 1} units @ ${formatCurrency(c.ratePerUnit || item.amount, school.currencySymbol, school.currency)}`, '—'],
        ['Supervision & Verification', `Supervised by ${c.supervisedBy || 'Estate Dept'} | Status: ${c.isJobCompleted ? 'Completed' : 'In Progress'}`, '—'],
      ],
      theme: 'grid',
      headStyles: { fillColor: [51, 65, 85], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 8 },
      margin: { left: 14, right: 14 },
    });
    currentY = (doc as any).lastAutoTable.finalY + 6;
  }

  // Description / Notes Box
  if (item.description || item.notes) {
    doc.setFillColor(248, 250, 252);
    doc.rect(14, currentY, pageWidth - 28, 16, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(14, currentY, pageWidth - 28, 16, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text('Expense Description / Narrative Notes:', 18, currentY + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    const splitDesc = doc.splitTextToSize(item.description || item.notes || '', pageWidth - 36);
    doc.text(splitDesc, 18, currentY + 10);

    currentY += 20;
  }

  // Total Payable Banner
  doc.setFillColor(241, 245, 249);
  doc.rect(14, currentY, pageWidth - 28, 15, 'F');
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.5);
  doc.rect(14, currentY, pageWidth - 28, 15, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('TOTAL AMOUNT DISBURSED / PAID:', 18, currentY + 10);

  doc.setFontSize(14);
  doc.setTextColor(16, 185, 129); // emerald-600
  doc.text(formatCurrency(item.amount, school.currencySymbol, school.currency), pageWidth - 20, currentY + 10, { align: 'right' });

  // Verification & Signatures section
  const sigBoxY = currentY + 22;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);

  // 1. Payee acknowledgment
  doc.line(14, sigBoxY + 14, 68, sigBoxY + 14);
  doc.text('Received By (Payee Signature):', 14, sigBoxY + 18);
  doc.setFont('helvetica', 'bold');
  doc.text(item.payee, 14, sigBoxY + 22);

  // 2. Bursar
  doc.setFont('helvetica', 'normal');
  doc.line(78, sigBoxY + 14, 132, sigBoxY + 14);
  doc.text('Disbursed By (Bursar):', 78, sigBoxY + 18);
  doc.setFont('helvetica', 'bold');
  doc.text(school.bursarName, 78, sigBoxY + 22);

  // 3. Principal Approval & Stamp
  doc.setFont('helvetica', 'normal');
  doc.line(142, sigBoxY + 14, 196, sigBoxY + 14);
  doc.text('Authorized By (Principal):', 142, sigBoxY + 18);
  doc.setFont('helvetica', 'bold');
  doc.text(school.principalName, 142, sigBoxY + 22);

  // Official Stamp Box
  doc.setDrawColor(203, 213, 225);
  doc.setLineDashPattern([2, 2], 0);
  doc.rect(142, sigBoxY + 26, 54, 18, 'S');
  doc.setLineDashPattern([], 0);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('Official School Stamp / Seal', 169, sigBoxY + 36, { align: 'center' });

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(`Official Payment Voucher — ${school.name} Finance Office | ${item.voucherNumber}`, pageWidth / 2, 288, { align: 'center' });

  doc.save(`${item.voucherNumber}_Payment_Voucher.pdf`);
};
