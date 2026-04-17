import { useContext, useState } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import { AuthContext } from '../context/authContext';
import api from '../utils/api';

export default function Login() {
    const [empId, setEmpId] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);


        try {

            const response = await api.post('/api/users/login', {
                emp_id: empId,
                password
            });
            console.log("Login successful:", response.data);
            login(response.data.user, response.data.token);

        } catch (err) {
            console.log("Login error:", err.response.data.message);
            alert("Login failed: " + err.response.data.message);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#1e1e2e] flex items-center justify-center p-4 font-sans">

            {/* Login Card */}
            <div className="max-w-md w-full bg-[#181825] rounded-2xl shadow-2xl border border-[#313244] p-8">

                {/* Header / Logo Area */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#89b4fa] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
                        <LogIn className="w-8 h-8 text-[#11111b]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#cdd6f4]">VisionHR Portal</h2>
                    <p className="text-[#a6adc8] text-sm mt-2">Sign in to access your employee dashboard</p>
                </div>


                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6">

                    {/* EMP ID Input */}
                    <div>
                        <label className="block text-sm font-medium text-[#cdd6f4] mb-2">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-[#a6adc8]" />
                            </div>
                            <input
                                type="text"
                                required
                                value={empId}
                                onChange={(e) => setEmpId(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2.5 border border-[#45475a] rounded-lg bg-[#313244] text-[#cdd6f4] placeholder-[#a6adc8] focus:outline-none focus:ring-2 focus:ring-[#89b4fa] focus:border-transparent transition-all duration-200"
                                placeholder="EMP_XXX"
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-medium text-[#cdd6f4]">Password</label>
                            <a href="#" className="text-sm text-[#89b4fa] hover:text-[#b4befe] transition-colors">
                                Forgot password?
                            </a>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-[#a6adc8]" />
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2.5 border border-[#45475a] rounded-lg bg-[#313244] text-[#cdd6f4] placeholder-[#a6adc8] focus:outline-none focus:ring-2 focus:ring-[#89b4fa] focus:border-transparent transition-all duration-200"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-[#11111b] bg-[#89b4fa] hover:bg-[#b4befe] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#181825] focus:ring-[#89b4fa] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-[#11111b]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Signing in...
                            </span>
                        ) : (
                            'Sign In'
                        )}
                    </button>

                </form>
            </div>

        </div>
    );
}