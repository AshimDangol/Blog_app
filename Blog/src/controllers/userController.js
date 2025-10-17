const jwt = require('jsonwebtoken');
const { User } = require('../models/User');

function signToken(user) {
	const secret = process.env.JWT_SECRET || 'dev';
	return jwt.sign({ id: user._id, role: user.role }, secret, { expiresIn: '7d' });
}

async function register(req, res, next) {
	try {
		const { name, email, password, role } = req.body;
		if (!name || !email || !password) return res.status(400).json({ message: 'Missing required fields' });
		const exists = await User.findOne({ email });
		if (exists) return res.status(409).json({ message: 'Email already in use' });
		const user = await User.create({ name, email, password, role });
		const token = signToken(user);
		return res.status(201).json({ user, token });
	} catch (e) {
		return next(e);
	}
}

async function login(req, res, next) {
	try {
		const { email, password } = req.body;
		if (!email || !password) return res.status(400).json({ message: 'Missing email or password' });
		const user = await User.findOne({ email }).select('+password');
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const valid = await user.comparePassword(password);
		if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
		const token = signToken(user);
		return res.json({ user: user.toJSON(), token });
	} catch (e) {
		return next(e);
	}
}

async function getProfile(req, res, next) {
	try {
		const user = await User.findById(req.params.id);
		if (!user) return res.status(404).json({ message: 'User not found' });
		return res.json({ user });
	} catch (e) {
		return next(e);
	}
}

async function remove(req, res, next) {
	try {
		const { id } = req.params;
		const requesterId = req.user?.id;
		if (requesterId !== id) return res.status(403).json({ message: 'Forbidden' });
		await User.findByIdAndDelete(id);
		return res.status(204).send();
	} catch (e) {
		return next(e);
	}
}

module.exports = { register, login, getProfile, remove };
module.exports.getMe = async function getMe(req, res, next) {
	try {
		const user = await User.findById(req.user.id);
		if (!user) return res.status(404).json({ message: 'User not found' });
		return res.json({ user });
	} catch (e) {
		return next(e);
	}
};


