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

            await axios.post('http://localhost:5000/api/payments', data, config);
            alert('Payment Submitted Successfully!');
            setStep(1); // Reset or redirect
        } catch (error) {
            console.error(error);
            alert('Payment Failed');
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Hostel Payment Portal</h1>

            {step === 1 && (
                <div className="bg-white p-6 rounded shadow-md max-w-lg mx-auto">
                    <h2 className="text-xl mb-4">Step 1: Calculate Fee</h2>
                    <div className="mb-4">
                        <label className="block mb-2">Room Type</label>
                        <select name="roomType" value={roomType} onChange={onChange} className="w-full border p-2 rounded">
                            <option value="single">Single</option>
                            <option value="double">Double</option>
                            <option value="triple">Triple</option>
                            <option value="four-person">Four Person</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="block mb-2">Facility</label>
                        <select name="facilityType" value={facilityType} onChange={onChange} className="w-full border p-2 rounded">
                            <option value="Non-AC">Non-AC</option>
                            <option value="AC">AC</option>
                        </select>
                    </div>
                    <button onClick={handleCalculate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
                        Calculate Fee
                    </button>
                </div>
            )}

            {step === 2 && feeDetails && (
                <div className="bg-white p-6 rounded shadow-md max-w-lg mx-auto">
                    <h2 className="text-xl mb-4">Step 2: Submit Payment</h2>
                    <div className="bg-gray-100 p-4 rounded mb-4">
                        <p><strong>Base Fee:</strong> Rs. {feeDetails.base}</p>
                        <p><strong>Facility Charge:</strong> Rs. {feeDetails.facility}</p>
                        <p className="text-xl font-bold mt-2">Total Payable: Rs. {feeDetails.total}</p>
                    </div>

                    <form onSubmit={onSubmit}>
                        <div className="mb-4">
                            <label className="block mb-2">Upload Payment Proof (Image/PDF)</label>
                            <input type="file" name="proof" onChange={onChange} className="w-full" required />
                        </div>
                        <div className="mb-4">
                            <label className="block mb-2">Transaction Reference (Optional)</label>
                            <input type="text" name="transactionReference" value={transactionReference} onChange={onChange} className="w-full border p-2 rounded" placeholder="Bank Ref No." />
                        </div>
                        <div className="flex gap-4">
                            <button type="button" onClick={() => setStep(1)} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 w-1/2">
                                Back
                            </button>
                            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-1/2">
                                Submit Payment
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default PaymentPortal;
