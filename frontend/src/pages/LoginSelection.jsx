import { Link } from 'react-router-dom';

const LoginSelection = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-brand-light via-white to-brand-green/10 flex flex-col items-center justify-center p-6 pt-24">
            <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl max-w-4xl w-full border border-white/50">
                <h1 className="text-4xl font-bold text-center text-brand-dark mb-4">Welcome to UniHostel</h1>
                <p className="text-center text-gray-500 mb-12 text-lg">Select your portal to continue securely.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Link to="/login" className="flex flex-col items-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-2xl hover:border-brand-green/30 transition duration-300 group transform hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-brand-green/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <div className="w-20 h-20 bg-brand-light rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:bg-brand-green group-hover:text-white transition duration-300 shadow-sm">🎓</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Student Login</h2>
                        <p className="text-sm text-gray-500 text-center leading-relaxed">Access your personal dashboard, pay hostel fees, and submit maintenance requests.</p>
                    </Link>

                    <Link to="/admin/login" className="flex flex-col items-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-2xl hover:border-purple-200 transition duration-300 group transform hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-purple-50 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <div className="w-20 h-20 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:bg-purple-600 group-hover:text-white transition duration-300 shadow-sm">👔</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Login</h2>
                        <p className="text-sm text-gray-500 text-center leading-relaxed">Manage hostels, monitor student activities, and oversee system settings.</p>
                    </Link>

                    <Link to="/admin/login" className="flex flex-col items-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-2xl hover:border-emerald-200 transition duration-300 group transform hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-emerald-50 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:bg-emerald-600 group-hover:text-white transition duration-300 shadow-sm">💰</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Finance Login</h2>
                        <p className="text-sm text-gray-500 text-center leading-relaxed">Manage payments, invoices, and generate financial reports.</p>
                    </Link>

                    <Link to="/admin/login" className="flex flex-col items-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-2xl hover:border-orange-200 transition duration-300 group transform hover:-translate-y-1 relative overflow-hidden">
                        <div className="absolute inset-0 bg-orange-50 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                        <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:bg-orange-500 group-hover:text-white transition duration-300 shadow-sm">🛠️</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Maintenance Login</h2>
                        <p className="text-sm text-gray-500 text-center leading-relaxed">View, track and resolve maintenance requests efficiently.</p>
                    </Link>
                </div>

                <div className="mt-12 text-center">
                    <Link to="/" className="text-gray-400 hover:text-brand-green font-medium transition duration-300 flex items-center justify-center">
                        <span className="mr-2">←</span> Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LoginSelection;
