import { useState, useEffect } from 'react';
import axios from 'axios';

const Hostels = () => {
    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHostels = async () => {
            try {
                // Assuming API runs on port 5000, update if different
                const res = await axios.get('/api/hostels');
                setHostels(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching hostels:', error);
                setLoading(false);
            }
        };
        fetchHostels();
    }, []);

    if (loading) {
        return <div className="text-center py-20">Loading hostels...</div>;
    }

    return (
        <div className="container mx-auto px-6 py-12 pt-28 min-h-screen bg-gray-50">
            <div className="text-center mb-16">
                <span className="text-brand-green font-bold tracking-wider uppercase text-sm">Accommodation</span>
                <h1 className="text-4xl font-bold text-brand-dark mt-2">Explore Our Hostels</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {hostels.map((hostel) => (
                    <div key={hostel._id} className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition duration-300 group flex flex-col h-full">
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src={hostel.images && hostel.images.length > 0 ? hostel.images[0] : 'https://via.placeholder.com/400x250'}
                                alt={hostel.name}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                            />
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-brand-green font-bold text-sm shadow-sm">
                                {hostel.roomTypes.length} Room Types
                            </div>
                        </div>
                        <div className="p-8 flex flex-col flex-grow">
                            <h3 className="text-2xl font-bold mb-2 text-brand-dark group-hover:text-brand-green transition duration-300">{hostel.name}</h3>
                            <p className="text-gray-500 mb-6 flex items-center">
                                <span className="mr-2">📍</span> {hostel.location}
                            </p>

                            <div className="space-y-3 mb-8 flex-grow">
                                {hostel.roomTypes.map((room, idx) => (
                                    <div key={idx} className="flex justify-between items-center text-sm p-3 bg-brand-light/30 rounded-xl">
                                        <span className="font-medium text-gray-700">{room.type}</span>
                                        <span className="font-bold text-brand-green">${room.price}<span className="text-xs text-gray-400 font-normal">/mo</span></span>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full bg-brand-green text-white py-3.5 rounded-xl font-bold hover:bg-brand-dark transition duration-300 shadow-lg shadow-brand-green/20">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Hostels;
