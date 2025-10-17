const { Comment } = require('../models/Comment');
const { Post } = require('../models/Post');

async function addComment(req, res, next) {
	try {
		const { postId } = req.params;
		const { content } = req.body;
		if (!content) return res.status(400).json({ message: 'Missing content' });
		const post = await Post.findById(postId);
		if (!post) return res.status(404).json({ message: 'Post not found' });
		const comment = await Comment.create({ post: postId, user: req.user.id, content });
		return res.status(201).json({ comment });
	} catch (e) {
		return next(e);
	}
}

async function updateComment(req, res, next) {
	try {
		const { id } = req.params;
		const { content } = req.body;
		const comment = await Comment.findById(id);
		if (!comment) return res.status(404).json({ message: 'Comment not found' });
		if (comment.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
		if (content !== undefined) comment.content = content;
		await comment.save();
		return res.json({ comment });
	} catch (e) {
		return next(e);
	}
}

async function deleteComment(req, res, next) {
	try {
		const { id } = req.params;
		const comment = await Comment.findById(id);
		if (!comment) return res.status(404).json({ message: 'Comment not found' });
		if (comment.user.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
		await comment.deleteOne();
		return res.status(204).send();
	} catch (e) {
		return next(e);
	}
}

module.exports = { addComment, updateComment, deleteComment };


