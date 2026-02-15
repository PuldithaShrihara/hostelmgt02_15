import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
    });

    const { name, email, password, role } = formData;

    const onChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };

    const onSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            toast.error('Please fill in all required fields');
            return;
        }

        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1500)),
            {
                loading: 'Creating account...',
                success: 'Registration successful! Please login.',
                error: 'Registration failed',
            }
        ).then(() => {
            console.log(formData);
        });
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50 pt-20">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-brand-dark">Create Account</h2>
                    <p className="text-gray-500 mt-2">Join us for a better living experience.</p>
                </div>

                <form onSubmit={onSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2 ml-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={onChange}
                            className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50"
                            placeholder="Full Name"
                        />
                    </div>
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
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2 ml-1">Role</label>
                        <div className="relative">
                            <select
                                name="role"
                                value={role}
                                onChange={onChange}
                                className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50 appearance-none"
                            >
                                <option value="student">Student</option>
                                <option value="admin">Admin</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                            </div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-brand-green text-white py-3.5 rounded-xl font-bold hover:bg-brand-dark transition duration-300 shadow-lg shadow-brand-green/20 mt-6"
                    >
                        Register
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-600">Already have an account? <Link to="/login" className="text-brand-green font-bold hover:underline">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
}

export default Register;
