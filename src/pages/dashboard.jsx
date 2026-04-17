import { useContext } from 'react';
import { AuthContext } from '../context/authContext';
import {
    Fingerprint,
    CalendarDays,
    ClockAlert,
    Timer
} from 'lucide-react';
import StatCard from '../components/dashboard/statCards';

export default function Dashboard() {
    const { user } = useContext(AuthContext);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <div className="space-y-6">

            {/* 1. Welcome Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        {getGreeting()}, {user?.name?.split(' ')[0] || 'Harsha'}! 👋
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Here is what's happening with your attendance today.
                    </p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors w-fit">
                    + Apply Leave
                </button>
            </div>

            {/* 2. Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                <StatCard
                    title="Today's Status"
                    value="IN at 08:15 AM"
                    subtitle="Punched in on time"
                    icon={Fingerprint}
                    colorClass="bg-emerald-100 text-emerald-600"
                />

                <StatCard
                    title="Available Leaves"
                    value="12 Days"
                    subtitle="Out of 21 total leaves"
                    icon={CalendarDays}
                    colorClass="bg-blue-100 text-blue-600"
                />

                <StatCard
                    title="Late Arrivals"
                    value="2 Days"
                    subtitle="This month"
                    icon={ClockAlert}
                    colorClass="bg-red-100 text-red-600"
                />

                <StatCard
                    title="Overtime (OT)"
                    value="8.5 Hrs"
                    subtitle="Total OT this month"
                    icon={Timer}
                    colorClass="bg-amber-100 text-amber-600"
                />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6 min-h-[300px] flex items-center justify-center text-slate-400">
                    Recent Attendance Table will go here...
                </div>
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 min-h-[300px] flex items-center justify-center text-slate-400">
                    Mini Leave Calender / Notice Board will go here...
                </div>
            </div>

        </div>
    );
}