import { useState, useContext } from 'react';
import { AuthContext } from '../context/authContext';
import api from '../utils/api';
import {
    UserCircle,
    Mail,
    Briefcase,
    Hash,
    CalendarDays,
    Lock,
    ShieldCheck,
    Eye,
    EyeOff
} from 'lucide-react';

export default function Profile() {
    const { user } = useContext(AuthContext);
    console.log(user);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });
    const [showPassword, setShowPassword] = useState(false);

    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        if (passwords.newPassword !== passwords.confirmPassword) {
            return setMessage({ text: 'New passwords do not match!', type: 'error' });
        }
        if (passwords.newPassword.length < 6) {
            return setMessage({ text: 'Password must be at least 6 characters long.', type: 'error' });
        }

        setIsLoading(true);
        try {
            const response = await api.put('/api/users/change-password', {
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword
            });

            setMessage({ text: response.data.message || 'Password updated successfully! 🎉', type: 'success' });
            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            setMessage({
                text: error.response?.data?.message || 'Failed to change password.',
                type: 'error'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Profile Settings</h2>
                <p className="text-sm text-slate-500 mt-1">Manage your account details and security.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 lg:col-span-1 h-fit">
                    <div className="flex flex-col items-center text-center border-b border-slate-100 pb-6 mb-6">
                        <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                            <UserCircle className="w-16 h-16" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">{user?.name}</h3>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 mt-2">
                            <ShieldCheck className="w-3.5 h-3.5" /> {user?.role || 'Employee'}
                        </span>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-slate-600 text-sm">
                            <Hash className="w-5 h-5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400 font-semibold">Employee ID</p>
                                <p className="font-medium text-slate-800">{user?.emp_id}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600 text-sm">
                            <Briefcase className="w-5 h-5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400 font-semibold">Designation</p>
                                <p className="font-medium text-slate-800">{user?.designation}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600 text-sm">
                            <Mail className="w-5 h-5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400 font-semibold">Official Email</p>
                                <p className="font-medium text-slate-800">{user?.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600 text-sm">
                            <CalendarDays className="w-5 h-5 text-slate-400" />
                            <div>
                                <p className="text-xs text-slate-400 font-semibold">Joined Date</p>
                                <p className="font-medium text-slate-800">
                                    {user?.joined_date ? new Date(user.joined_date).toISOString().split('T')[0] : '--'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-400 text-center">
                            Please contact HR to update your personal details.
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 lg:col-span-2 h-fit">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <Lock className="w-5 h-5 text-blue-600" />
                        Change Password
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-5 max-w-md">

                        {message.text && (
                            <div className={`p-3 rounded-lg text-sm font-medium ${message.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                {message.text}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Current Password</label>
                            <input
                                type="password"
                                name="currentPassword"
                                required
                                value={passwords.currentPassword}
                                onChange={handleChange}
                                className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">New Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="newPassword"
                                    required
                                    value={passwords.newPassword}
                                    onChange={handleChange}
                                    className="w-full p-2.5 pr-10 border border-slate-300 rounded-lg bg-slate-50 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Confirm New Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="confirmPassword"
                                required
                                value={passwords.confirmPassword}
                                onChange={handleChange}
                                className="w-full p-2.5 border border-slate-300 rounded-lg bg-slate-50 text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex items-center justify-center py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-lg transition-colors disabled:opacity-70 mt-2"
                        >
                            {isLoading ? 'Updating...' : 'Update Password'}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}