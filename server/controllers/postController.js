const { Post } = require('../models');

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      body: req.body.content
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    await Post.update(
      {
        title: req.body.title,
        body: req.body.content,
      },
      { where: { id: req.params.id } }
    );
    res.json({ message: 'Post updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    await Post.destroy({
      where: { id: req.params.id }
    });

    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
