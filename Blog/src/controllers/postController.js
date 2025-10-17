const { Post } = require('../models/Post');
const { Like } = require('../models/Like');

async function createPost(req, res, next) {
	try {
		const { title, content } = req.body;
		if (!title || !content) return res.status(400).json({ message: 'Missing required fields' });
		const post = await Post.create({ title, content, author: req.user.id });
		return res.status(201).json({ post });
	} catch (e) {
		return next(e);
	}
}

async function getAllPosts(req, res, next) {
	try {
		const page = Math.max(parseInt(req.query.page || '1', 10), 1);
		const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 100);
		const skip = (page - 1) * limit;
		const posts = await Post.find()
			.sort({ createdAt: -1 })
			.skip(skip)
			.limit(limit)
			.populate('author', 'name email role');
		const total = await Post.countDocuments();
		return res.json({ data: posts, page, limit, total });
	} catch (e) {
		return next(e);
	}
}

async function getPostById(req, res, next) {
	try {
		const post = await Post.findById(req.params.id).populate('author', 'name email role');
		if (!post) return res.status(404).json({ message: 'Post not found' });
		return res.json({ post });
	} catch (e) {
		return next(e);
	}
}

async function updatePost(req, res, next) {
	try {
		const { title, content } = req.body;
		const post = await Post.findById(req.params.id);
		if (!post) return res.status(404).json({ message: 'Post not found' });
		if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
		if (title !== undefined) post.title = title;
		if (content !== undefined) post.content = content;
		await post.save();
		return res.json({ post });
	} catch (e) {
		return next(e);
	}
}

async function deletePost(req, res, next) {
	try {
		const post = await Post.findById(req.params.id);
		if (!post) return res.status(404).json({ message: 'Post not found' });
		if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
		await post.deleteOne();
		return res.status(204).send();
	} catch (e) {
		return next(e);
	}
}

async function likePost(req, res, next) {
	try {
		const { id } = req.params;
		await Like.create({ user: req.user.id, post: id });
		return res.status(201).json({ message: 'Liked' });
	} catch (e) {
		if (e.code === 11000) return res.status(200).json({ message: 'Already liked' });
		return next(e);
	}
}

async function unlikePost(req, res, next) {
	try {
		const { id } = req.params;
		await Like.findOneAndDelete({ user: req.user.id, post: id });
		return res.status(200).json({ message: 'Unliked' });
	} catch (e) {
		return next(e);
	}
}

async function getLikesCount(req, res, next) {
	try {
		const { id } = req.params;
		const [{ count } = { count: 0 }] = await Like.aggregate([
			{ $match: { post: new (require('mongoose').Types.ObjectId)(id) } },
			{ $count: 'count' },
		]);
		return res.json({ postId: id, likes: count });
	} catch (e) {
		return next(e);
	}
}

module.exports = {
	createPost,
	getAllPosts,
	getPostById,
	updatePost,
	deletePost,
	likePost,
	unlikePost,
	getLikesCount,
};


