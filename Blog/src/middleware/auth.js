const jwt = require('jsonwebtoken');
const { User } = require('../models/User');

function authenticate(req, res, next) {
	const header = req.headers.authorization || '';
	const bearer = header.trim();
	const hasBearer = /^Bearer\s+/i.test(bearer);
	const token = hasBearer ? bearer.replace(/^Bearer\s+/i, '') : null;
	if (!token) return res.status(401).json({ message: 'Unauthorized: missing Bearer token' });
	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev');
		req.user = { id: payload.id, role: payload.role };
		return next();
	} catch (err) {
		return res.status(401).json({ message: 'Unauthorized: invalid or expired token' });
	}
}

async function requireOwnership(modelGetter, idParam = 'id') {
	return async (req, res, next) => {
		try {
			const resource = await modelGetter(req).findById(req.params[idParam]);
			if (!resource) return res.status(404).json({ message: 'Not found' });
			const ownerId = resource.author || resource.user || resource.owner;
			if (!ownerId) return res.status(403).json({ message: 'Forbidden' });
			if (ownerId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
			return next();
		} catch (e) {
			return next(e);
		}
	};
}

module.exports = { authenticate, requireOwnership };


