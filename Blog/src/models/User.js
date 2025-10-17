const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const USER_ROLES = ['user', 'admin'];

const userSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, unique: true, lowercase: true, index: true },
		password: { type: String, required: true, minlength: 6, select: false },
		role: { type: String, enum: USER_ROLES, default: 'user' },
	},
	{ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } }
);

// Hash password before save if modified
userSchema.pre('save', async function preSave(next) {
	if (!this.isModified('password')) return next();
	const saltRounds = 10;
	this.password = await bcrypt.hash(this.password, saltRounds);
	return next();
});

userSchema.methods.comparePassword = async function comparePassword(candidate) {
	return bcrypt.compare(candidate, this.password);
};

// Hide sensitive fields
userSchema.methods.toJSON = function toJSON() {
	const obj = this.toObject({ versionKey: false });
	delete obj.password;
	return obj;
};

const User = mongoose.model('User', userSchema);

module.exports = { User, USER_ROLES };


