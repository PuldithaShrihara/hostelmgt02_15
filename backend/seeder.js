const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Hostel = require('./models/hostelModel');

dotenv.config();

connectDB();

const hostels = [
    {
        name: 'Unity Hall (Boys)',
        location: 'North Campus',
        description: 'A modern hostel with all necessary amenities for students.',
        roomTypes: [
            { type: 'Single', price: 150, capacity: 1, available: true },
            { type: 'Double', price: 100, capacity: 2, available: true },
        ],
        facilities: ['WiFi', 'Gym', 'Common Room'],
        images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80']
    },
    {
        name: 'Liberty Hall (Girls)',
        location: 'South Campus',
        description: 'Safe and secure environment with 24/7 security.',
        roomTypes: [
            { type: 'Single', price: 160, capacity: 1, available: true },
            { type: 'Double', price: 110, capacity: 2, available: true },
            { type: 'Triple', price: 90, capacity: 3, available: true },
        ],
        facilities: ['WiFi', 'Study Hall', 'Garden'],
        images: ['https://images.unsplash.com/photo-1596276020587-8044fe049813?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80']
    },
    {
        name: 'Innovation House (Co-ed)',
        location: 'East Campus',
        description: 'Premium accommodation for research scholars.',
        roomTypes: [
            { type: 'Single Studio', price: 250, capacity: 1, available: true },
        ],
        facilities: ['WiFi', 'AC', 'Private Kitchen'],
        images: ['https://images.unsplash.com/photo-1522771753035-0a1539503ed5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80']
    }
];

const importData = async () => {
    try {
        await Hostel.deleteMany();

        await Hostel.insertMany(hostels);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Hostel.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
