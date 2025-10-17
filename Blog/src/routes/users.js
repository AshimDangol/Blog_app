const { Router } = require('express');
const { register, login, getProfile, remove, getMe } = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const { requireFields } = require('../middleware/validate');

const router = Router();

router.post('/register', requireFields(['name', 'email', 'password']), register);
router.post('/login', requireFields(['email', 'password']), login);
router.get('/me', authenticate, getMe);
router.get('/:id', authenticate, getProfile);
router.delete('/:id', authenticate, remove);

module.exports = router;


