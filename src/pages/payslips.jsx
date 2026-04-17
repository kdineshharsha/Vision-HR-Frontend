import { useState, useEffect } from 'react';
import api from '../utils/api';
import {
    FileText,
    CalendarDays,
    Download,
    ChevronRight,
    Search,
    Printer
} from 'lucide-react';

export default function Payslips() {
    const [payslips, setPayslips] = useState([]);
    const [selectedSlip, setSelectedSlip] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const currentYear = new Date().getFullYear();
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedMonth, setSelectedMonth] = useState('All');

    const years = [2024, 2025, 2026, 2027];
    const months = [
        { value: 'All', label: 'All Months' },
        { value: 1, label: 'January' }, { value: 2, label: 'February' },
        { value: 3, label: 'March' }, { value: 4, label: 'April' },
        { value: 5, label: 'May' }, { value: 6, label: 'June' },
        { value: 7, label: 'July' }, { value: 8, label: 'August' },
        { value: 9, label: 'September' }, { value: 10, label: 'October' },
        { value: 11, label: 'November' }, { value: 12, label: 'December' }
    ];

    const fetchPayslips = async () => {
        setIsLoading(true);
        try {
            const response = await api.get(`/api/payroll/my-payslips?year=${selectedYear}&month=${selectedMonth}`);
            const data = response.data.data;
            console.log("Payslips fetched:", data);
            setPayslips(data);
            if (data.length > 0) setSelectedSlip(data[0]);
            else setSelectedSlip(null);
        } catch (error) {
            console.error("Error fetching payslips:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchPayslips();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedYear, selectedMonth]);

    const formatMonth = (monthString) => {
        if (!monthString) return '';
        const [year, month] = monthString.split('-');
        const date = new Date(year, month - 1);
        return date.toLocaleString('default', { month: 'long', year: 'numeric' });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="space-y-6">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">My Payslips</h2>
                    <p className="text-sm text-slate-500 mt-1">View and download your monthly salary slips.</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-lg border border-slate-200 shadow-sm w-fit">
                    <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-md focus:ring-blue-500 p-2 outline-none cursor-pointer">
                        {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value === 'All' ? 'All' : Number(e.target.value))} className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-md focus:ring-blue-500 p-2 outline-none cursor-pointer min-w-[120px]">
                        {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                    </select>
                    <button onClick={fetchPayslips} className="p-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100"><Search className="w-4 h-4" /></button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-fit lg:max-h-[700px] flex flex-col print:hidden">
                    <div className="p-4 border-b border-slate-200 bg-slate-50">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-blue-600" />
                            {selectedMonth === 'All' ? `History for ${selectedYear}` : `Slip for ${months.find(m => m.value === selectedMonth)?.label} ${selectedYear}`}
                        </h3>
                    </div>

                    <div className="overflow-y-auto flex-1 p-2">
                        {isLoading ? (
                            <p className="text-center text-slate-500 p-4">Loading payslips...</p>
                        ) : payslips.length === 0 ? (
                            <p className="text-center text-slate-500 p-4">No payslips found.</p>
                        ) : (
                            payslips.map((slip) => (
                                <button key={slip._id} onClick={() => setSelectedSlip(slip)} className={`w-full text-left p-3 rounded-lg mb-2 flex items-center justify-between transition-colors ${selectedSlip?._id === slip._id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50 border border-transparent'}`}>
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg ${selectedSlip?._id === slip._id ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}><FileText className="w-5 h-5" /></div>
                                        <div>
                                            <p className="font-semibold text-slate-800">{formatMonth(slip.month)}</p>
                                            <p className="text-xs text-slate-500 font-medium">Net: Rs. {slip.net_pay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className={`w-5 h-5 ${selectedSlip?._id === slip._id ? 'text-blue-600' : 'text-slate-400'}`} />
                                </button>
                            ))
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2">
                    {selectedSlip ? (
                        <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">

                            {/* Action Bar (Print/Download) - Print කරද්දී පේන්නේ නෑ */}
                            <div className="p-4 border-b border-slate-200 flex justify-end gap-3 bg-slate-50 print:hidden">
                                <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg transition-colors">
                                    <Printer className="w-4 h-4" /> Print
                                </button>
                                <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors">
                                    <Download className="w-4 h-4" /> Download PDF
                                </button>
                            </div>

                            <div id="printable-payslip" className="p-8 sm:p-12 bg-white text-black font-sans">

                                {/* Company Logo & Header */}
                                <div className="flex justify-between items-start mb-6">
                                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                                        Pay Slip For the Month of {formatMonth(selectedSlip.month)}
                                    </h1>
                                    <div className="text-right">
                                        {/* Company Logo Placeholder */}
                                        <h2 className="text-2xl font-black text-slate-800 tracking-tighter">VisionHR</h2>
                                    </div>
                                </div>

                                {/* Employee Details Grid */}
                                <div className="grid grid-cols-2 gap-y-2 text-sm sm:text-base font-medium mb-8">
                                    <div className="flex"><span className="w-28 font-bold">Emp. No.</span><span>: {selectedSlip.emp_id}</span></div>
                                    <div className="flex"><span className="w-28 font-bold">EPF No:</span><span>: {selectedSlip.user.epf_no || '--'}</span></div>

                                    <div className="flex col-span-2"><span className="w-28 font-bold">Emp. Name</span><span>: {selectedSlip.user.name}</span></div>

                                    <div className="flex col-span-2"><span className="w-28 font-bold">Department</span><span>: {selectedSlip.user.department || 'IT'}</span></div>
                                    <div className="flex col-span-2"><span className="w-28 font-bold">Designation</span><span>: {selectedSlip.user.designation}</span></div>
                                </div>

                                {/* The Salary Table */}
                                <table className="w-full text-sm sm:text-base mb-6">
                                    <thead>
                                        <tr className="border-b-2 border-black">
                                            <th className="text-left font-bold py-2">Description</th>
                                            <th className="text-right font-bold py-2">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        {/* Basic Salary Box */}
                                        <tr>
                                            <td className="py-1">
                                                <span className="border border-black px-2 py-0.5 inline-block font-bold">Basic Salary</span>
                                            </td>
                                            <td className="text-right font-bold">
                                                {selectedSlip.basic_salary_snapshot.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </td>
                                        </tr>

                                        {/* Earnings List */}
                                        {selectedSlip.earnings.map((earning, idx) => {
                                            if (earning.name === "Basic Salary") return null; // Basic එක උඩින් දැම්ම නිසා මේක අයින් කරනවා
                                            return (
                                                <tr key={`earn-${idx}`}>
                                                    <td className="py-1 pl-2">{earning.name}</td>
                                                    <td className="text-right py-1">{earning.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                                </tr>
                                            );
                                        })}

                                        {/* Total Gross Pay Box */}
                                        <tr>
                                            <td className="py-2">
                                                <span className="border border-black px-2 py-0.5 inline-block font-bold">Total Gross Pay</span>
                                            </td>
                                            <td className="text-right font-bold py-2">
                                                {selectedSlip.gross_pay.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </td>
                                        </tr>

                                        {/* Spacer */}
                                        <tr><td colSpan="2" className="py-2"></td></tr>

                                        {/* Deductions List */}
                                        {selectedSlip.deductions.map((deduction, idx) => (
                                            <tr key={`ded-${idx}`}>
                                                <td className="py-1 pl-2">{deduction.name}</td>
                                                <td className="text-right py-1">{deduction.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                            </tr>
                                        ))}

                                        {/* Spacer */}
                                        <tr><td colSpan="2" className="py-2"></td></tr>

                                        {/* Net Pay Boxes */}
                                        <tr className="border-t border-black">
                                            <td className="py-2">
                                                <span className="border border-black px-2 py-0.5 inline-block font-bold">Net Pay</span>
                                            </td>
                                            <td className="text-right font-bold py-2">
                                                {selectedSlip.net_pay.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="py-1">
                                                <span className="border border-black px-2 py-0.5 inline-block font-bold">Total Bank transferred</span>
                                            </td>
                                            <td className="text-right font-bold py-1">
                                                {selectedSlip.net_pay.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </td>
                                        </tr>

                                    </tbody>
                                </table>

                                {/* Bank Details Footer */}
                                <div className="mt-8 pt-4 border-t-2 border-black text-sm">
                                    <p className="font-bold mb-2">Net salary is credited to A/C XXXXXX1839</p>
                                    <div className="flex justify-between w-3/4">
                                        <p>Bank:</p>
                                        <p>City Branch</p>
                                    </div>
                                    <p className="mt-4 text-xs italic text-gray-600">
                                        *The above shown basic salary figure is inclusive of Government approved Budgetary Relief Allowance*
                                    </p>
                                    <div className="mt-6 pt-2 border-t border-gray-400 text-xs text-center text-gray-500">
                                        Copyright © {currentYear} VisionHR Solutions (Pvt) Ltd. <br />
                                        Printed as at {new Date().toLocaleDateString()} on {new Date().toLocaleTimeString()}
                                    </div>
                                </div>

                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col items-center justify-center text-slate-400 print:hidden">
                            <FileText className="w-16 h-16 mb-4 opacity-50" />
                            <p>No payslip selected</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}