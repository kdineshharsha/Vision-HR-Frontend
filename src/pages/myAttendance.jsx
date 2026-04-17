import { useState, useEffect } from 'react';
import api from '../utils/api';
import {
    CalendarDays,
    ClockAlert,
    Timer,
    CalendarCheck,
    Search
} from 'lucide-react';

export default function MyAttendance() {
    const currentDate = new Date();

    // State for Filters
    const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1); // 1 to 12
    const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

    // State for Data
    const [attendanceData, setAttendanceData] = useState([]);
    const [summary, setSummary] = useState({
        presentDays: 0,
        lateDays: 0,
        totalOtHours: 0
    });
    const [isLoading, setIsLoading] = useState(true);

    const months = [
        { value: 1, label: 'January' }, { value: 2, label: 'February' },
        { value: 3, label: 'March' }, { value: 4, label: 'April' },
        { value: 5, label: 'May' }, { value: 6, label: 'June' },
        { value: 7, label: 'July' }, { value: 8, label: 'August' },
        { value: 9, label: 'September' }, { value: 10, label: 'October' },
        { value: 11, label: 'November' }, { value: 12, label: 'December' }
    ];

    const years = [2024, 2025, 2026, 2027];

    // Fetch Data Function
    const fetchAttendance = async () => {
        setIsLoading(true);
        try {
            const response = await api.get(`/api/attendance/my-attendance?month=${selectedMonth}&year=${selectedYear}`);
            const records = response.data.data;

            setAttendanceData(records);

            // Summary එක ලෝකලි හදාගන්නවා
            let lateCount = 0;
            let otTotalMins = 0;

            records.forEach(record => {
                if (record.status === 'Late' || record.late_minutes > 0) lateCount++;
                if (record.ot_minutes > 0) otTotalMins += record.ot_minutes;
            });

            setSummary({
                presentDays: records.length,
                lateDays: lateCount,
                totalOtHours: (otTotalMins / 60).toFixed(1)
            });

        } catch (error) {
            console.error("Error fetching attendance:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchAttendance();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedMonth, selectedYear]);

    return (
        <div className="space-y-6">

            {/* Header & Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">My Attendance</h2>
                    <p className="text-sm text-slate-500 mt-1">View your daily attendance records and monthly summary.</p>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
                    <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(Number(e.target.value))}
                        className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none cursor-pointer font-medium"
                    >
                        {months.map(m => (
                            <option key={m.value} value={m.value}>{m.label}</option>
                        ))}
                    </select>

                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none cursor-pointer font-medium"
                    >
                        {years.map(y => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>

                    <button
                        onClick={fetchAttendance}
                        className="p-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition-colors"
                        title="Refresh"
                    >
                        <Search className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        <CalendarCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Days Present</p>
                        <h3 className="text-xl font-bold text-slate-800">{summary.presentDays} Days</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                        <ClockAlert className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Late Days</p>
                        <h3 className="text-xl font-bold text-slate-800">{summary.lateDays} Days</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Timer className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Total OT</p>
                        <h3 className="text-xl font-bold text-slate-800">{summary.totalOtHours} Hrs</h3>
                    </div>
                </div>
            </div>

            {/* Attendance Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <CalendarDays className="w-5 h-5 text-blue-600" />
                        Attendance Records
                    </h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 text-slate-500 text-sm">
                            <tr>
                                <th className="p-4 font-semibold">Date</th>
                                <th className="p-4 font-semibold">Check In</th>
                                <th className="p-4 font-semibold">Check Out</th>
                                <th className="p-4 font-semibold">Work Hrs</th>
                                <th className="p-4 font-semibold">Late (Mins)</th>
                                <th className="p-4 font-semibold">OT (Mins)</th>
                                <th className="p-4 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">

                            {isLoading ? (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-slate-400">Loading records...</td>
                                </tr>
                            ) : attendanceData.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-slate-400">No attendance records found for this month.</td>
                                </tr>
                            ) : (
                                attendanceData.map((record) => (
                                    <tr key={record._id} className="hover:bg-slate-50 transition-colors">
                                        {/* Date */}
                                        <td className="p-4 font-medium text-slate-700">
                                            {new Date(record.date).toISOString().split('T')[0]}
                                        </td>

                                        {/* Check In / Out */}
                                        <td className="p-4 text-slate-600 font-mono">{record.in_time}</td>
                                        <td className="p-4 text-slate-600 font-mono">{record.out_time}</td>

                                        {/* Work Hours */}
                                        <td className="p-4 text-slate-600">{record.work_hours > 0 ? `${record.work_hours} h` : '--'}</td>

                                        {/* Late Mins (Red if late) */}
                                        <td className={`p-4 font-medium ${record.late_minutes > 0 ? 'text-red-500' : 'text-slate-400'}`}>
                                            {record.late_minutes > 0 ? record.late_minutes : '--'}
                                        </td>

                                        {/* OT Mins (Green if OT) */}
                                        <td className={`p-4 font-medium ${record.ot_minutes > 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
                                            {record.ot_minutes > 0 ? record.ot_minutes : '--'}
                                        </td>

                                        {/* Status Badge */}
                                        <td className="p-4">
                                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold
                        ${record.status === 'Present' ? 'bg-emerald-100 text-emerald-700' :
                                                    record.status === 'Late' ? 'bg-amber-100 text-amber-700' :
                                                        'bg-slate-100 text-slate-700'}`}
                                            >
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}