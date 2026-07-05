import express from "express";
import {
  createReaction,
  getAll,
  getAllByUser,
  getAllByPost,
} from "../controllers/reaction.controller.js";
const router = express.Router();
router.post("/reaction", createReaction);
router.get("/reaction", getAll);
router.get("/reaction/user/:userId", getAllByUser);
router.get("/reaction/post/:postId", getAllByPost);

// router.get("/:userId",getUsersPost)
export default router;
