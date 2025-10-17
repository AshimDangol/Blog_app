require('dotenv').config();

const http = require('http');
const app = require('./app');
const { connectToDatabase } = require('./config/db');

const PORT = process.env.PORT || 4000;

// Start server immediately; connect to DB asynchronously and report status
const server = http.createServer(app);

server.listen(PORT, () => {
	/* eslint-disable no-console */
	console.log(`Server listening on port ${PORT}`);
});

connectToDatabase()
	.then(() => {
		/* eslint-disable no-console */
		console.log('MongoDB connected');
	})
	.catch((error) => {
		/* eslint-disable no-console */
		console.error('MongoDB connection error:', error.message);
	});


