import express from "express"
import { getUsers, createUser,deletUser,editputUser,editpatchUser} from "../controllers/userTest.controller.js"
const router=express.Router()

router.get('/test',getUsers)
//router.get('/search',findUser)
router.post('/test',createUser)
router.delete('/test/:id',deletUser)
router.put('/test/:id',editputUser)
router.patch('/test/:id',editpatchUser)
router.patch('/test/:id',editpatchUser)
export default router