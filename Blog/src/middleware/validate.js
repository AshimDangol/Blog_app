function requireFields(fields) {
	return (req, res, next) => {
		for (const field of fields) {
			if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
				return res.status(400).json({ message: `Missing field: ${field}` });
			}
		}
		return next();
	};
}

module.exports = { requireFields };


