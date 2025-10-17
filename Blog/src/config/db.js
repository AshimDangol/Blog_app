const mongoose = require('mongoose');

let isConnected = false;

async function connectToDatabase() {
	if (isConnected) return mongoose.connection;

	const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blog_db';
	mongoose.set('strictQuery', true);
	await mongoose.connect(mongoUri, {
		serverSelectionTimeoutMS: 5000,
	});
	isConnected = true;
	return mongoose.connection;
}

module.exports = { connectToDatabase };


