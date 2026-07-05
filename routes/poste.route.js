import express from "express"
import { 
    createPost,getAlPost ,getUsersPost} from "../controllers/post.controller.js"
const router=express.Router()
router.post('/post',createPost)
router.get('/post',getAlPost)

router.get('/post/:userId',getUsersPost)
export default router