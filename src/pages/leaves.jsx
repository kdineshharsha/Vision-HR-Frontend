import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/authContext';
import api from '../utils/api';
import {
    CalendarDays,
    Stethoscope,
    Clock,
    Palmtree,
    Send,
    CheckCircle2,
    XCircle,
    Clock3
} from 'lucide-react';

export default function Leaves() {
    const { user } = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    const [formData, setFormData] = useState({
        leave_type: 'Casual',
        date: '',
        reason: ''
    });

    const [balances, setBalances] = useState({
        casual_leaves: 0,
        annual_leaves: 0,
        medical_leaves: 0,
        short_leaves: 0
    });

    const [leaveHistory, setLeaveHistory] = useState([]);

    // 1. Data Backend එකෙන් ගේන Function එක
    const fetchMyLeavesData = async () => {
        try {
            const response = await api.get('/api/leaves/my-leaves');
            console.log("Leaves data fetched:", response.data.data);
            const { balances, history } = response.data.data;

            if (balances) setBalances(balances);
            if (history) setLeaveHistory(history);
        } catch (error) {
            console.error("Error fetching leaves data:", error);
        } finally {
            setIsFetching(false);
        }
    };

    // Page එක ලෝඩ් වෙද්දි Data ගන්නවා
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchMyLeavesData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        console.log("Submitting leave application with data:", user);

        try {
            const payload = {
                emp_id: user.user_id,
                date: formData.date,
                leave_type: formData.leave_type,
                reason: formData.reason
            };

            const response = await api.post('/api/leaves/apply', payload);

            if (response.data.success) {
                alert('Leave application submitted successfully! 🎉');

                setFormData({ leave_type: 'Casual', date: '', reason: '' });


                fetchMyLeavesData();
            }

        } catch (error) {
            console.error("Apply Leave Error:", error);
            alert(error.response?.data?.message || 'Failed to apply leave. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return <div className="text-slate-500 mt-10 text-center">Loading leave data...</div>;
    }

    return (
        <div className="space-y-6">

            <div>
                <h2 className="text-2xl font-bold text-slate-800">Leave Management</h2>
                <p className="text-sm text-slate-500 mt-1">Apply for leaves and view your leave balances.</p>
            </div>

            {/* 1. Leave Balances Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Palmtree className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Casual Leaves</p>
                        <h3 className="text-xl font-bold text-slate-800">{balances.casual_leaves} Left</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                        <CalendarDays className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Annual Leaves</p>
                        <h3 className="text-xl font-bold text-slate-800">{balances.annual_leaves} Left</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                        <Stethoscope className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Medical Leaves</p>
                        <h3 className="text-xl font-bold text-slate-800">{balances.medical_leaves} Left</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-500">Short Leaves</p>
                        <h3 className="text-xl font-bold text-slate-800">{balances.short_leaves} Left</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">

                {/* 2. Apply Leave Form */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 lg:col-span-1 h-fit">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Apply for Leave</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Leave Type</label>
                            <select
                                required
                                value={formData.leave_type}
                                onChange={(e) => setFormData({ ...formData, leave_type: e.target.value })}
                                className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            >
                                <option value="Casual">Casual Leave</option>
                                <option value="Annual">Annual Leave</option>
                                <option value="Short Leave">Short Leave</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Date</label>
                            <input
                                type="date"
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Reason / Notes</label>
                            <textarea
                                required
                                rows="3"
                                placeholder="Briefly explain the reason..."
                                value={formData.reason}
                                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors disabled:opacity-70"
                        >
                            <Send className="w-4 h-4" />
                            {isLoading ? 'Submitting...' : 'Submit Application'}
                        </button>
                    </form>
                </div>

                {/* 3. Leave History Table */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 lg:col-span-2 overflow-hidden">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">My Leave History</h3>
                    <div className="overflow-x-auto max-h-[400px]">
                        <table className="w-full text-left border-collapse">
                            <thead className="sticky top-0 bg-white shadow-sm z-10">
                                <tr className="bg-slate-50 border-b border-slate-200 text-sm text-slate-500">
                                    <th className="p-3 font-semibold rounded-tl-lg">Date</th>
                                    <th className="p-3 font-semibold">Type</th>
                                    <th className="p-3 font-semibold">Reason</th>
                                    <th className="p-3 font-semibold rounded-tr-lg">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm divide-y divide-slate-100">
                                {leaveHistory.map((leave) => (
                                    <tr key={leave._id} className="hover:bg-slate-50 transition-colors">
                                        {/* Database එකෙන් එන දිනය YYYY-MM-DD විදිහට කඩාගන්නවා */}
                                        <td className="p-3 font-medium text-slate-700">
                                            {new Date(leave.date).toISOString().split('T')[0]}
                                        </td>
                                        <td className="p-3 text-slate-600">{leave.leave_type}</td>
                                        <td className="p-3 text-slate-600 truncate max-w-[150px]">{leave.reason}</td>
                                        <td className="p-3">
                                            {leave.status === 'Approved' && (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                                                    <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                                                </span>
                                            )}
                                            {leave.status === 'Pending' && (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                                                    <Clock3 className="w-3.5 h-3.5" /> Pending
                                                </span>
                                            )}
                                            {leave.status === 'Rejected' && (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                                                    <XCircle className="w-3.5 h-3.5" /> Rejected
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}

                                {leaveHistory.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="p-8 text-center text-slate-400">
                                            No leave records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}