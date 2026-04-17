import { NavLink, } from 'react-router-dom';
import { useContext } from 'react';
import {
    LayoutDashboard,
    CalendarCheck,
    CalendarOff,
    ReceiptText,
    UserCircle,
    LogOut,
    X
} from 'lucide-react';
import { AuthContext } from '../../context/authContext';

export default function Sidebar({ isOpen, toggleSidebar }) {
    const { logout } = useContext(AuthContext);

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'My Attendance', path: '/attendance', icon: CalendarCheck },
        { name: 'Leave Management', path: '/leaves', icon: CalendarOff },
        { name: 'My Payslips', path: '/payslips', icon: ReceiptText },
        { name: 'Profile Settings', path: '/profile', icon: UserCircle },
    ];

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar Container */}
            <div className={`
        fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-50 flex flex-col
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static lg:block
      `}>

                {/* Logo Area */}
                <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-blue-600 font-extrabold text-xl">V</span>
                        </div>
                        <span className="text-xl font-bold text-slate-800">VisionHR</span>
                    </div>
                    {/* Mobile Close Button */}
                    <button onClick={toggleSidebar} className="lg:hidden text-slate-500 hover:text-slate-700">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => {
                                    if (window.innerWidth < 1024) toggleSidebar();
                                }}
                                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
                            >
                                <Icon className="w-5 h-5" />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </div>

                {/* Logout Section */}
                <div className="p-4 border-t border-slate-200">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>

            </div>
        </>
    );
}