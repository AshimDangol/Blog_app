const { Router } = require('express');
const { addComment, updateComment, deleteComment } = require('../controllers/commentController');
const { authenticate } = require('../middleware/auth');
const { requireFields } = require('../middleware/validate');

const router = Router();

router.post('/:postId', authenticate, requireFields(['content']), addComment);
router.put('/:id', authenticate, updateComment);
router.delete('/:id', authenticate, deleteComment);

module.exports = router;


