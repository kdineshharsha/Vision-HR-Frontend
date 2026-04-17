import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/authContext';
import { Link } from 'react-router-dom';
import {
    Fingerprint,
    CalendarDays,
    ClockAlert,
    Timer,
    Activity,
    BarChart3,
    ChevronRight
} from 'lucide-react';
import StatCard from '../components/dashboard/statCards';
import api from '../utils/api';

export default function Dashboard() {
    const { user } = useContext(AuthContext);

    const [stats, setStats] = useState({
        todayStatus: 'Loading...',
        statusSubtitle: 'Fetching data...',
        statusColor: 'bg-slate-100 text-slate-500',
        availableLeaves: '--',
        lateDays: '--',
        otHours: '--'
    });

    const [recentLogs, setRecentLogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const response = await api.get('/api/users/dashboard-stats');
                const data = response.data.data;

                console.log("Dashboard stats fetched:", data);

                setStats({
                    todayStatus: data.today_status === 'IN' ? `IN at ${data.in_time}` : 'Not Punched Yet',
                    statusSubtitle: data.today_status === 'IN' ? 'Scanned in successfully' : 'Awaiting your scan',
                    statusColor: data.today_status === 'IN' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500',
                    availableLeaves: data.available_leaves,
                    lateDays: data.late_days_this_month,
                    otHours: data.ot_hours_this_month
                });

                setRecentLogs(data.recent_attendance || []);

            } catch (error) {
                console.error("Error fetching dashboard stats:", error);
                setStats(prev => ({
                    ...prev,
                    todayStatus: 'Error',
                    statusSubtitle: 'Could not load status'
                }));
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const maxChartMinutes = Math.max(
        10,
        ...recentLogs.map(log => Math.max(log.late_minutes || 0, log.ot_minutes || 0))
    );

    return (
        <div className="space-y-6">

            {/* 1. Welcome Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        {getGreeting()}, {user?.name?.split(' ')[0] || 'Employee'}! 👋
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Here is what's happening with your attendance today.
                    </p>
                </div>
                <Link to="/leaves" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors w-fit text-center">
                    + Apply Leave
                </Link>
            </div>

            {/* 2. Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard
                    title="Today's Status"
                    value={stats.todayStatus}
                    subtitle={stats.statusSubtitle}
                    icon={Fingerprint}
                    colorClass={stats.statusColor}
                />
                <StatCard
                    title="Available Leaves"
                    value={isLoading ? '--' : `${stats.availableLeaves} Days`}
                    subtitle="Out of standard allowance"
                    icon={CalendarDays}
                    colorClass="bg-blue-100 text-blue-600"
                />
                <StatCard
                    title="Late Arrivals"
                    value={isLoading ? '--' : `${stats.lateDays} Days`}
                    subtitle="This month"
                    icon={ClockAlert}
                    colorClass="bg-red-100 text-red-600"
                />
                <StatCard
                    title="Overtime (OT)"
                    value={isLoading ? '--' : `${stats.otHours} Hrs`}
                    subtitle="Total OT this month"
                    icon={Timer}
                    colorClass="bg-amber-100 text-amber-600"
                />
            </div>

            {/* 3. Table & Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

                {/* 🔴 Left Side: Recent Attendance Table */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-blue-600" />
                            Recent Attendance
                        </h3>
                        <Link to="/attendance" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                            View All <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left">
                            <thead className="bg-white text-slate-500 text-sm border-b border-slate-100">
                                <tr>
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">Check In</th>
                                    <th className="p-4 font-semibold">Check Out</th>
                                    <th className="p-4 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-sm">
                                {isLoading ? (
                                    <tr><td colSpan="4" className="p-8 text-center text-slate-400">Loading records...</td></tr>
                                ) : recentLogs.length === 0 ? (
                                    <tr><td colSpan="4" className="p-8 text-center text-slate-400">No recent records found.</td></tr>
                                ) : (
                                    recentLogs.map((log) => (
                                        <tr key={log._id} className="hover:bg-slate-50 transition-colors">
                                            <td className="p-4 font-medium text-slate-700">
                                                {new Date(log.date).toISOString().split('T')[0]}
                                            </td>
                                            <td className="p-4 text-slate-600 font-mono">{log.in_time || '--'}</td>
                                            <td className="p-4 text-slate-600 font-mono">{log.out_time || '--'}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold
                                                    ${log.status === 'Present' ? 'bg-emerald-100 text-emerald-700' :
                                                        log.status === 'Late' ? 'bg-amber-100 text-amber-700' :
                                                            'bg-slate-100 text-slate-700'}`}
                                                >
                                                    {log.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 🔴 Right Side: Custom CSS Activity Chart */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6">
                        <BarChart3 className="w-5 h-5 text-blue-600" />
                        Activity (Last 5 Days)
                    </h3>

                    {isLoading ? (
                        <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">Loading chart...</div>
                    ) : recentLogs.length === 0 ? (
                        <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">Not enough data</div>
                    ) : (
                        <div className="flex-1 flex flex-col">
                            {/* Bars Container */}
                            <div className="flex-1 flex items-end justify-between gap-2 border-b border-slate-100 pb-2 h-40">
                                {recentLogs.slice().reverse().map((log, index) => {
                                    const lateHeight = Math.max(1, ((log.late_minutes || 0) / maxChartMinutes) * 100);
                                    const otHeight = Math.max(1, ((log.ot_minutes || 0) / maxChartMinutes) * 100);

                                    const dayName = new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' });

                                    return (
                                        <div key={index} className="flex flex-col items-center gap-2 w-full group relative">

                                            {/* Tooltip on Hover */}
                                            <div className="absolute -top-10 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                                                Late: {log.late_minutes || 0}m | OT: {log.ot_minutes || 0}m
                                            </div>

                                            <div className="w-full flex justify-center items-end gap-1 h-32">
                                                {/* OT Bar (Green) */}
                                                <div
                                                    className="w-1/2 max-w-[16px] bg-emerald-400 rounded-t-sm transition-all duration-500 hover:bg-emerald-500"
                                                    style={{ height: `${log.ot_minutes > 0 ? otHeight : 0}%` }}
                                                ></div>
                                                {/* Late Bar (Red) */}
                                                <div
                                                    className="w-1/2 max-w-[16px] bg-red-400 rounded-t-sm transition-all duration-500 hover:bg-red-500"
                                                    style={{ height: `${log.late_minutes > 0 ? lateHeight : 0}%` }}
                                                ></div>
                                            </div>
                                            <span className="text-xs font-medium text-slate-500">{dayName}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Chart Legend */}
                            <div className="flex justify-center gap-6 mt-4 text-xs font-semibold text-slate-600">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 bg-emerald-400 rounded-sm"></div> OT Mins
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 bg-red-400 rounded-sm"></div> Late Mins
                                </div>
                            </div>
                        </div>
                    )}
                </div>

            </div>

        </div>
    );
}