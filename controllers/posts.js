const mongoose = require("mongoose");
const PostMessage = require("../models/postMessage.js");

const LIMIT = 8; // posts per page

// GET /posts?page=1 — fetch paginated posts from MongoDB
const getPosts = async (req, res) => {
  const { page } = req.query; // e.g. ?page=1

  try {
    const startIndex = (Number(page) - 1) * LIMIT; // which post to start from
    const total = await PostMessage.countDocuments({}); // total post count for page math

    const posts = await PostMessage.find()
      .sort({ _id: -1 })          // newest first
      .limit(LIMIT)               // only return 8
      .skip(startIndex);          // skip posts from previous pages

    res.status(200).json({
      data: posts,
      currentPage: Number(page),
      numberOfPages: Math.ceil(total / LIMIT), // total pages needed
    });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// POST /posts — create a new post (auth required)
const createPost = async (req, res) => {
  const post = req.body;

  const newPostMessage = new PostMessage({
    ...post,
    creator: req.userId,          // attached by auth middleware
    createdAt: new Date().toISOString(),
  });

  try {
    await newPostMessage.save();
    res.status(201).json(newPostMessage);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
};

// PATCH /posts/:id — update an existing post (auth required)
const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, message, creator, selectedFile, tags } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).send(`No post with id: ${id}`);

  const updateFields = {};
  if (creator !== undefined) updateFields.creator = creator;
  if (title !== undefined) updateFields.title = title;
  if (message !== undefined) updateFields.message = message;
  if (tags !== undefined) updateFields.tags = tags;
  if (selectedFile !== undefined) updateFields.selectedFile = selectedFile;

  const updatedPost = await PostMessage.findByIdAndUpdate(
    id,
    { $set: updateFields }, // $set only changes specified fields
    { new: true }           // return updated doc, not old one
  );

  res.json(updatedPost);
};

// DELETE /posts/:id — delete a post (auth required)
const deletePost = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).send(`No post with id: ${id}`);

  await PostMessage.findByIdAndDelete(id);
  res.json({ message: "Post deleted successfully." });
};

// PATCH /posts/:id/likePost — toggle like (auth required)
const likePost = async (req, res) => {
  const { id } = req.params;

  if (!req.userId) return res.json({ message: "Unauthenticated" });

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).send(`No post with id: ${id}`);

  const post = await PostMessage.findById(id);

  // Check if user already liked this post
  const index = post.likes.findIndex((id) => id === String(req.userId));

  if (index === -1) {
    post.likes.push(req.userId); // not liked yet → add
  } else {
    post.likes = post.likes.filter((id) => id !== String(req.userId)); // already liked → remove
  }

  const updatedPost = await PostMessage.findByIdAndUpdate(id, post, { new: true });
  res.status(200).json(updatedPost);
};

module.exports = { getPosts, createPost, updatePost, deletePost, likePost };
