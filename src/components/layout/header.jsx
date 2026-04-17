import { useContext } from 'react';
import { Menu, Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';

export default function Header({ toggleSidebar }) {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    const getPageTitle = () => {
        const path = location.pathname.split('/')[1];
        if (!path) return 'Dashboard';
        return path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');
    };

    return (
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">

            {/* Left side: Hamburger (Mobile) + Page Title */}
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="lg:hidden p-2 rounded-md text-slate-500 hover:bg-slate-100"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold text-slate-800 hidden sm:block">
                    {getPageTitle()}
                </h1>
            </div>

            {/* Right side: Notification + User Profile */}
            <div className="flex items-center gap-4">
                <button className="p-2 rounded-full text-slate-500 hover:bg-slate-100 relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="hidden sm:block text-right">
                        <div className="text-sm font-semibold text-slate-700">{user?.name || 'Employee'}</div>
                        <div className="text-xs text-slate-500">{user?.designation || 'Staff'}</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
                        {user?.name?.charAt(0) || 'E'}
                    </div>
                </div>
            </div>

        </header>
    );
}