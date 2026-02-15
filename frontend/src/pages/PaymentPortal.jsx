import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function PaymentPortal() {
    const [step, setStep] = useState(1);
    const [feeDetails, setFeeDetails] = useState(null);
    const [formData, setFormData] = useState({
        roomType: 'single',
        facilityType: 'Non-AC',
        transactionReference: '',
        proof: null
    });

    const { roomType, facilityType, transactionReference } = formData;
    const navigate = useNavigate();

    const handleCalculate = async () => {
        // In a real app, this would call backend, but simpler to mock for now or use the endpoint
        // Let's use the endpoint we created
        // const res = await axios.post('/api/payments/calculate', { roomType, facilityType }, config);

        // Simulating calculation for immediate feedback without auth token setup in frontend yet
        const basePrices = { 'single': 5000, 'double': 3000, 'triple': 2500, 'four-person': 2000 };
        const facilityCharge = facilityType === 'AC' ? 2000 : 0;
        setFeeDetails({
            total: (basePrices[roomType] || 0) + facilityCharge,
            base: basePrices[roomType],
            facility: facilityCharge
        });
        setStep(2);
    };

    const onChange = (e) => {
        if (e.target.name === 'proof') {
            setFormData({ ...formData, proof: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!feeDetails) return;

        const data = new FormData();
        data.append('amount', feeDetails.total);
        data.append('roomType', roomType);
        data.append('facilityType', facilityType);
        data.append('transactionReference', transactionReference);
        data.append('proof', formData.proof);

        try {
            // Need to get token from localStorage (assuming we saved it there on login)
            const user = JSON.parse(localStorage.getItem('user'));
            const token = user ? user.token : null;

            if (!token) {
                alert("Please login first");
                navigate('/login');
                return;
            }

            const config = {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            };

            await axios.post('/api/payments', data, config);
            alert('Payment Submitted Successfully!');
            setStep(1); // Reset or redirect
        } catch (error) {
            console.error(error);
            alert('Payment Failed');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-28 pb-12 px-6">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-12">
                    <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Secure Transactions</span>
                    <h1 className="text-4xl font-bold text-brand-dark mt-2">Hostel Payment Portal</h1>
                </div>

                {step === 1 && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                        <div className="bg-brand-dark p-6 text-white text-center">
                            <h2 className="text-2xl font-bold">Step 1: Calculate Fee</h2>
                            <p className="text-brand-light/80 text-sm mt-1">Select your accommodation preferences</p>
                        </div>
                        <div className="p-8 md:p-10 space-y-6">
                            <div>
                                <label className="block text-gray-700 font-bold mb-3 ml-1">Room Type</label>
                                <select
                                    name="roomType"
                                    value={roomType}
                                    onChange={onChange}
                                    className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50 appearance-none cursor-pointer"
                                >
                                    <option value="single">Single Occupancy</option>
                                    <option value="double">Double Occupancy</option>
                                    <option value="triple">Triple Occupancy</option>
                                    <option value="four-person">Four Person Sharing</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 font-bold mb-3 ml-1">Facility Type</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => onChange({ target: { name: 'facilityType', value: 'Non-AC' } })}
                                        className={`py-4 rounded-xl font-bold border transition duration-300 ${facilityType === 'Non-AC' ? 'bg-brand-green text-white border-brand-green shadow-lg shadow-brand-green/20' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-green/50'}`}
                                    >
                                        Non-AC
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onChange({ target: { name: 'facilityType', value: 'AC' } })}
                                        className={`py-4 rounded-xl font-bold border transition duration-300 ${facilityType === 'AC' ? 'bg-brand-green text-white border-brand-green shadow-lg shadow-brand-green/20' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-green/50'}`}
                                    >
                                        AC
                                    </button>
                                </div>
                            </div>
                            <button
                                onClick={handleCalculate}
                                className="w-full bg-brand-dark text-white py-4 rounded-xl font-bold hover:bg-brand-green transition duration-300 shadow-lg mt-4"
                            >
                                Calculate Fee
                            </button>
                        </div>
                    </div>
                )}

                {step === 2 && feeDetails && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden animation-fade-in">
                        <div className="bg-brand-dark p-6 text-white text-center relative">
                            <button
                                onClick={() => setStep(1)}
                                className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition"
                            >
                                ← Back
                            </button>
                            <h2 className="text-2xl font-bold">Step 2: Submit Payment</h2>
                        </div>

                        <div className="p-8 md:p-10">
                            <div className="bg-brand-light/50 p-6 rounded-2xl border border-brand-green/10 mb-8">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-600">Base Fee</span>
                                    <span className="font-bold text-gray-800">Rs. {feeDetails.base.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
                                    <span className="text-gray-600">Facility Charge</span>
                                    <span className="font-bold text-gray-800">Rs. {feeDetails.facility.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xl font-bold text-brand-dark">Total Payable</span>
                                    <span className="text-2xl font-bold text-brand-green">Rs. {feeDetails.total.toLocaleString()}</span>
                                </div>
                            </div>

                            <form onSubmit={onSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-bold mb-3 ml-1">Upload Payment Proof</label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-brand-green transition duration-300 bg-gray-50 group cursor-pointer relative">
                                        <input
                                            type="file"
                                            name="proof"
                                            onChange={onChange}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            required
                                        />
                                        <div className="text-gray-500 group-hover:text-brand-green transition">
                                            <p className="font-bold">Click to upload image or PDF</p>
                                            {formData.proof && <p className="text-sm mt-2 text-brand-green">{formData.proof.name}</p>}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-3 ml-1">Transaction Reference (Optional)</label>
                                    <input
                                        type="text"
                                        name="transactionReference"
                                        value={transactionReference}
                                        onChange={onChange}
                                        className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-4 focus:ring-brand-green/10 transition duration-300 bg-gray-50"
                                        placeholder="Enter Bank Reference No."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-brand-green text-white py-4 rounded-xl font-bold hover:bg-brand-dark transition duration-300 shadow-lg shadow-brand-green/20"
                                >
                                    Confirm & Submit Payment
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PaymentPortal;
