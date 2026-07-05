import Reaction from "../models/reaction.model.js";
import Post from "./../models/post.model.js";
import User from "../models/user.model.js";
import mongoose from "mongoose";
export const createReaction = async (req, res) => {
  try {
    const { text, userId, postId } = req.body;
    if (!text || !userId || !postId) {
      return res
        .status(400)
        .json({ error: "text,userId and postId are required" });
    }
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({error:"invalid userId"})
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ error: "user not found" });
    }
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(400).json({ error: "post not found" });
    }
    const reaction = await Reaction.create({
      text,
      user: userId,
      post: postId,
    });
    return res.status(201).json({ message: "created succ", reaction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const getAll = async (req, res) => {
  try {
    const reactions = await Reaction.find().populate("user","nom email").populate("post", "title content");
    return res.status(200).json({ message: "all reactions", reactions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const getAllByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ error: "id is required" });
    }
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ error: "user not found" });
    }

    const reactions = await Reaction.find({ user: userId }).populate(
      "user",
      "nom email",
    );
    res.status(200).json({ reactions, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const getAllByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      return res.status(400).json({ error: "id is required" });
    }
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: "post not found" });
    }

    const reactions = await Reaction.find({ post: postId }).populate(
      "post",
      "title content",
    );
    res.status(200).json({ reactions, post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
