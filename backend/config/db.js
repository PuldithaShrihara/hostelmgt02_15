const mongoose = require('mongoose');

const dns = require('dns');

const connectDB = async () => {
    try {
        // Force DNS to use Google Public DNS to resolve SRV record issues
        dns.setServers(['8.8.8.8', '8.8.4.4']);

        const conn = await mongoose.connect(process.env.MONGO_URI, {
            family: 4
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        // Retry connection logic could go here
        process.exit(1);
    }
};

module.exports = connectDB;
