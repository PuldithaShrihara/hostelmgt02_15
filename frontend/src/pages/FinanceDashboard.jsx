import { useState, useEffect } from 'react';
import axios from 'axios';

function FinanceDashboard() {
    const [payments, setPayments] = useState([]);
    const [summary, setSummary] = useState({ totalRevenue: 0, pendingPayments: 0 });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const token = user ? user.token : null;
            if (!token) return;

            const config = { headers: { 'Authorization': `Bearer ${token}` } };

            const paymentRes = await axios.get('/api/payments', config);
            setPayments(paymentRes.data);

            // Calculate summary locally for now or fetch from /summary endpoint
            const pending = paymentRes.data.filter(p => p.status === 'Pending').length;
            const revenue = paymentRes.data.reduce((acc, curr) => curr.status === 'Accepted' ? acc + curr.amount : acc, 0);
            setSummary({ totalRevenue: revenue, pendingPayments: pending });

        } catch (error) {
            console.error(error);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const token = user ? user.token : null;
            const config = { headers: { 'Authorization': `Bearer ${token}` } };

            await axios.put(`/api/payments/${id}`, { status }, config);
            fetchData(); // Refresh
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-12 px-6">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-10">
                    <div>
                        <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Administration</span>
                        <h1 className="text-4xl font-bold text-brand-dark mt-2">Finance Dashboard</h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-center justify-between">
                        <div>
                            <h3 className="text-gray-500 font-medium mb-1">Total Revenue</h3>
                            <p className="text-4xl font-bold text-brand-dark">Rs. {summary.totalRevenue.toLocaleString()}</p>
                        </div>
                        <div className="h-16 w-16 bg-brand-light rounded-full flex items-center justify-center text-3xl">
                            💰
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex items-center justify-between">
                        <div>
                            <h3 className="text-gray-500 font-medium mb-1">Pending Requests</h3>
                            <p className="text-4xl font-bold text-yellow-500">{summary.pendingPayments}</p>
                        </div>
                        <div className="h-16 w-16 bg-yellow-50 rounded-full flex items-center justify-center text-3xl">
                            ⏳
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="px-8 py-6 border-b border-gray-100 bg-brand-dark/5">
                        <h3 className="font-bold text-xl text-brand-dark">Transaction History</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Student</th>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Amount</th>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Type</th>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Date</th>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Proof</th>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Status</th>
                                    <th className="py-5 px-8 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {payments.map(payment => (
                                    <tr key={payment._id} className="hover:bg-gray-50 transition duration-150">
                                        <td className="py-5 px-8 font-medium text-gray-800">{payment.student?.name || 'Unknown'}</td>
                                        <td className="py-5 px-8 text-brand-dark font-bold">Rs. {payment.amount.toLocaleString()}</td>
                                        <td className="py-5 px-8 text-gray-600">{payment.roomType} <span className="text-xs ml-1 text-gray-400">({payment.facilityType})</span></td>
                                        <td className="py-5 px-8 text-gray-500">{new Date(payment.createdAt).toLocaleDateString()}</td>
                                        <td className="py-5 px-8">
                                            <a href={payment.proofUrl} target="_blank" rel="noopener noreferrer" className="text-brand-green font-medium hover:underline flex items-center gap-1">
                                                <span>View</span> ↗
                                            </a>
                                        </td>
                                        <td className="py-5 px-8">
                                            <span className={`px-4 py-2 rounded-full text-xs font-bold ${payment.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                                                payment.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {payment.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="py-5 px-8">
                                            {payment.status === 'Pending' ? (
                                                <div className="flex gap-3">
                                                    <button onClick={() => handleStatusUpdate(payment._id, 'Accepted')} className="bg-brand-green text-white px-4 py-2 rounded-lg hover:bg-brand-dark transition text-xs font-bold">Accept</button>
                                                    <button onClick={() => handleStatusUpdate(payment._id, 'Rejected')} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-xs font-bold">Reject</button>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 text-sm italic">Completed</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="py-12 text-center text-gray-500">No payment records found.</td>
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

export default FinanceDashboard;
