const { Router } = require('express');
const userRoutes = require('./users');
const postRoutes = require('./posts');
const commentRoutes = require('./comments');

const router = Router();

router.get('/', (req, res) => {
	return res.json({ message: 'API root' });
});

router.use('/users', userRoutes);
router.use('/posts', postRoutes);
router.use('/comments', commentRoutes);

module.exports = router;


