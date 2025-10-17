const { Router } = require('express');
const {
	createPost,
	getAllPosts,
	getPostById,
	updatePost,
	deletePost,
	likePost,
	unlikePost,
	getLikesCount,
} = require('../controllers/postController');
const { authenticate } = require('../middleware/auth');
const { requireFields } = require('../middleware/validate');

const router = Router();

router.post('/', authenticate, requireFields(['title', 'content']), createPost);
router.get('/', getAllPosts);
router.get('/:id', getPostById);
router.put('/:id', authenticate, updatePost);
router.delete('/:id', authenticate, deletePost);

router.post('/:id/like', authenticate, likePost);
router.delete('/:id/unlike', authenticate, unlikePost);
router.get('/:id/likes', getLikesCount);

module.exports = router;


