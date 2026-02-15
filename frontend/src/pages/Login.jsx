import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const { email, password } = formData;

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please fill in all fields');
            return;
        }
        // Simulate login
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1000)),
            {
                loading: 'Logging in...',
                success: 'Login successful! Redirecting...',
                error: 'Login failed',
            }
        ).then(() => {
            console.log(formData);
        });
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50 pt-20">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-brand-dark">Student Login</h2>
                    <p className="text-gray-500 mt-2">Welcome back! Please enter your details.</p>
                </div>

                <form onSubmit={onSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50"
                            placeholder="student@university.edu"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2 ml-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-brand-green text-white py-3.5 rounded-xl font-bold hover:bg-brand-dark transition duration-300 shadow-lg shadow-brand-green/20"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-600">Don't have an account? <Link to="/register" className="text-brand-green font-bold hover:underline">Register here</Link></p>
                </div>
            </div>
        </div>
    );
}

export default Login;
