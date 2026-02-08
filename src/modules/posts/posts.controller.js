import { Router } from "express";
import { createPost,deletePost,getAllPostsDetails,getPostsWithCommentCount} from "./posts.service.js";

const router = Router();

router.post("/", async (req, res) => {
  const result = await createPost(req.body)
  return res.status(201).json({message: "Post created successfully", data: result})
});
router.delete("/:id", async (req, res) => {
  const result = await deletePost(req.params.id);
  return res.status(200).json({message:"Post deleted successfully", data: result});
});

router.get("/details", async (req, res) => {
const result = await getAllPostsDetails();
  return res.status(200).json({message: "Get all posts details", data: result});
});

router.get("/comment-count", async (req, res) => {
  const result = await getPostsWithCommentCount();
  return res.status(200).json({message: "Get posts with comment count", data: result});
});

export default router;