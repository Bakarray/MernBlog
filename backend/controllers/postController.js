import asyncHandler from "express-async-handler";
import Post from "../models/Post.js";

/**
 * @description     Get all posts
 * @route           GET /api/posts
 * @access          Public
 */
export const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({}).populate("author", "username");
  res.json(posts);
});

/**
 * @description     Get single post by ID
 * @route           GET /api/post/:id
 * @access          Public
 */
export const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate(
    "author",
    "username"
  );

  if (post) {
    res.json(post);
  } else {
    res.status(404);
    throw new Error("Post not found");
  }
});

/**
 * @description     Create a post
 * @route           POST /api/posts
 * @access          Private
 */
export const createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    res.status(400);
    throw new Error("Please add a title and content");
  }

  const post = new Post({
    title,
    content,
    author: req.user._id,
  });

  const createdPost = await post.save();
  res.status(201).json(createdPost);
});

/**
 * @description     Update a post
 * @route           PUT /api/posts/:id
 * @access          Private
 */
export const updatePost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;

  const post = await Post.findById(req.params.id);

  if (post) {
    // Make sure the logged in user matches the post author
    if (post.author.toString() !== req.user.id) {
      res.status(401);
      throw new Error("Not authorized to update this post");
    }

    post.title = title || post.title;
    post.content = content || post.content;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } else {
    res.status(404);
    throw new Error("Post not found");
  }
});

/**
 * @description     Delete a post
 * @route           DELETE /api/posts/:id
 * @access          Private
 */
export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (post) {
    // Make sure the logged in user matches the post author
    if (post.author.toString() !== req.user.id) {
      res.status(401);
      throw new Error("Not authorized to delete this post");
    }

    await Post.deleteOne({ _id: post._id });
    res.json({ message: "Post removed" });
  } else {
    res.status(404);
    throw new Error("Post not found");
  }
});
