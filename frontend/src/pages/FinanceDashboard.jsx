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

            const paymentRes = await axios.get('http://localhost:5000/api/payments', config);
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

            await axios.put(`http://localhost:5000/api/payments/${id}`, { status }, config);
            fetchData(); // Refresh
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Finance Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-100 p-6 rounded shadow">
                    <h3 className="text-lg font-bold">Total Revenue</h3>
                    <p className="text-3xl">Rs. {summary.totalRevenue}</p>
                </div>
                <div className="bg-yellow-100 p-6 rounded shadow">
                    <h3 className="text-lg font-bold">Pending Requests</h3>
                    <p className="text-3xl">{summary.pendingPayments}</p>
                </div>
            </div>

            <div className="bg-white rounded shadow overflow-x-auto">
                <table className="min-w-full">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="py-2 px-4 text-left">Student</th>
                            <th className="py-2 px-4 text-left">Amount</th>
                            <th className="py-2 px-4 text-left">Type</th>
                            <th className="py-2 px-4 text-left">Date</th>
                            <th className="py-2 px-4 text-left">Proof</th>
                            <th className="py-2 px-4 text-left">Status</th>
                            <th className="py-2 px-4 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map(payment => (
                            <tr key={payment._id} className="border-b">
                                <td className="py-2 px-4">{payment.student?.name || 'Unknown'}</td>
                                <td className="py-2 px-4">Rs. {payment.amount}</td>
                                <td className="py-2 px-4">{payment.roomType} / {payment.facilityType}</td>
                                <td className="py-2 px-4">{new Date(payment.createdAt).toLocaleDateString()}</td>
                                <td className="py-2 px-4">
                                    <a href={`http://localhost:5000${payment.proofUrl}`} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">View</a>
                                </td>
                                <td className="py-2 px-4">
                                    <span className={`px-2 py-1 rounded text-sm ${payment.status === 'Accepted' ? 'bg-green-200 text-green-800' :
                                            payment.status === 'Rejected' ? 'bg-red-200 text-red-800' :
                                                'bg-yellow-200 text-yellow-800'
                                        }`}>
                                        {payment.status}
                                    </span>
                                </td>
                                <td className="py-2 px-4">
                                    {payment.status === 'Pending' && (
                                        <div className="flex gap-2">
                                            <button onClick={() => handleStatusUpdate(payment._id, 'Accepted')} className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 text-sm">Accept</button>
                                            <button onClick={() => handleStatusUpdate(payment._id, 'Rejected')} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-sm">Reject</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default FinanceDashboard;
