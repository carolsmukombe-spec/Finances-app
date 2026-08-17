import {
  Document,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  Packer,
  Header,
  Footer,
  PageNumber,
  NumberFormat,
} from 'docx';
import { saveAs } from 'file-saver';
import { ExpenseItem, SchoolProfile, BudgetCategory } from '../types';
import { formatCurrency, formatDate, getCategoryLabel } from './formatters';

export const generateExpenseReportWord = async (
  expenses: ExpenseItem[],
  school: SchoolProfile,
  title = 'School Expenditure & Financial Report',
  dateRangeStr = 'All Records',
  budgets?: BudgetCategory[]
) => {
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

  const borderNone = {
    top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  };

  const borderThin = {
    top: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
  };

  // 1. Summary Category Table Rows
  const summaryCategoryRows = [
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          shading: { fill: '0F172A' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Expense Category', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '0F172A' },
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'Count', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '0F172A' },
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'Total Amount', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '0F172A' },
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: '% Share', bold: true, color: 'FFFFFF' })] })],
        }),
      ],
    }),
    ...[
      { name: 'School Purchases (Supplies, Labs, Books, Food)', key: 'purchases' },
      { name: 'Teacher Travel & Subsistence (T&S Allowances)', key: 'travel_subsistence' },
      { name: 'Meetings & Worker Allowances (PTA, Board, Staff)', key: 'meetings_refreshments' },
      { name: 'Staff Salaries (Faculty & Support Payroll)', key: 'salaries' },
      { name: 'Contract Job Wages (Casual Labor, Repairs, Invigilators)', key: 'contract_wages' },
    ].map((cat, i) => {
      const c = catMap[cat.key];
      const pct = totalAmount > 0 ? ((c.total / totalAmount) * 100).toFixed(1) + '%' : '0%';
      return new TableRow({
        children: [
          new TableCell({
            shading: { fill: i % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            borders: borderThin,
            children: [new Paragraph({ children: [new TextRun({ text: cat.name })] })],
          }),
          new TableCell({
            shading: { fill: i % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            borders: borderThin,
            children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: c.count.toString() })] })],
          }),
          new TableCell({
            shading: { fill: i % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            borders: borderThin,
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [new TextRun({ text: formatCurrency(c.total, school.currencySymbol, school.currency), bold: true })],
              }),
            ],
          }),
          new TableCell({
            shading: { fill: i % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            borders: borderThin,
            children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: pct })] })],
          }),
        ],
      });
    }),
    new TableRow({
      children: [
        new TableCell({
          shading: { fill: 'E2E8F0' },
          borders: borderThin,
          children: [new Paragraph({ children: [new TextRun({ text: 'GRAND TOTAL EXPENDITURE', bold: true, color: '0F172A' })] })],
        }),
        new TableCell({
          shading: { fill: 'E2E8F0' },
          borders: borderThin,
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: expenses.length.toString(), bold: true })] })],
        }),
        new TableCell({
          shading: { fill: 'E2E8F0' },
          borders: borderThin,
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({
                  text: formatCurrency(totalAmount, school.currencySymbol, school.currency),
                  bold: true,
                  color: '059669',
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          shading: { fill: 'E2E8F0' },
          borders: borderThin,
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: '100.0%', bold: true })] })],
        }),
      ],
    }),
  ];

  // 2. Detailed Itemized Table
  const itemizedTableRows = [
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Date', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Voucher No', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Category', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Description / Purpose', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Payee / Recipient', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ children: [new TextRun({ text: 'Method', bold: true, color: 'FFFFFF' })] })],
        }),
        new TableCell({
          shading: { fill: '334155' },
          children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'Amount', bold: true, color: 'FFFFFF' })] })],
        }),
      ],
    }),
    ...expenses.map((item, idx) => {
      return new TableRow({
        children: [
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: formatDate(item.date), size: 18 })] })],
          }),
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: item.voucherNumber, size: 18, bold: true })] })],
          }),
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: getCategoryLabel(item.category), size: 18 })] })],
          }),
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: item.title, size: 18 })] })],
          }),
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: item.payee, size: 18 })] })],
          }),
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: item.paymentMethod, size: 18 })] })],
          }),
          new TableCell({
            borders: borderThin,
            shading: { fill: idx % 2 === 0 ? 'F8FAFC' : 'FFFFFF' },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: formatCurrency(item.amount, school.currencySymbol, school.currency),
                    size: 18,
                    bold: true,
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }),
  ];

  // 3. Signatures Table in Word
  const signTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: borderNone,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: borderNone,
            children: [
              new Paragraph({ children: [new TextRun({ text: '__________________________________', color: '94A3B8' })] }),
              new Paragraph({ children: [new TextRun({ text: 'Prepared By: ' + school.bursarName, bold: true })] }),
              new Paragraph({ children: [new TextRun({ text: 'School Bursar / Finance Officer', color: '64748B' })] }),
              new Paragraph({ children: [new TextRun({ text: 'Date: ________________________', color: '64748B' })] }),
            ],
          }),
          new TableCell({
            borders: borderNone,
            children: [
              new Paragraph({ children: [new TextRun({ text: '__________________________________', color: '94A3B8' })] }),
              new Paragraph({ children: [new TextRun({ text: 'Approved By: ' + school.principalName, bold: true })] }),
              new Paragraph({ children: [new TextRun({ text: 'Principal / Head of School', color: '64748B' })] }),
              new Paragraph({ children: [new TextRun({ text: 'Date: ________________________', color: '64748B' })] }),
            ],
          }),
        ],
      }),
    ],
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${school.name} — Financial Expense Report (${school.currentTerm})`,
                    size: 16,
                    color: '94A3B8',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: `Confidential Document | ${school.name} | Page `, size: 16, color: '94A3B8' }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: '94A3B8' }),
                  new TextRun({ text: ' of ', size: 16, color: '94A3B8' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: '94A3B8' }),
                ],
              }),
            ],
          }),
        },
        children: [
          // Header
          new Paragraph({
            heading: HeadingLevel.TITLE,
            children: [new TextRun({ text: school.name.toUpperCase(), bold: true, size: 32, color: '0F172A' })],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${school.motto} | ${school.address} | Phone: ${school.phone} | Email: ${school.email}`,
                size: 18,
                color: '64748B',
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Registration: ${school.taxOrRegistrationNumber} | Academic Term: ${school.currentTerm}`,
                size: 18,
                color: '64748B',
              }),
            ],
          }),
          new Paragraph({ text: '' }),

          // Report Title
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun({ text: title, bold: true, size: 26, color: '1E293B' })],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Generated on: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })} | Reporting Filter: ${dateRangeStr}`,
                size: 18,
                color: '64748B',
                italics: true,
              }),
            ],
          }),
          new Paragraph({ text: '' }),

          // Section 1: Executive Summary Table
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: '1. Executive Category Summary', bold: true, size: 22, color: '0F172A' })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: summaryCategoryRows,
          }),
          new Paragraph({ text: '' }),

          // Section 2: Detailed Itemized Ledger
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: '2. Itemized Expenditure Ledger', bold: true, size: 22, color: '0F172A' })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: itemizedTableRows,
          }),
          new Paragraph({ text: '' }),
          new Paragraph({ text: '' }),

          // Section 3: Authorizations
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: '3. Approvals & Audit Authorizations', bold: true, size: 22, color: '0F172A' })],
          }),
          signTable,
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const filename = `School_Expense_Report_${new Date().toISOString().slice(0, 10)}.docx`;
  saveAs(blob, filename);
};
