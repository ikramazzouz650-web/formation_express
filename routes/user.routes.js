import express from "express"
import { 
    getUsers,
     createUser,
     getById,
     deletUser,
   updateUser,
    editsalaire
    } from "../controllers/user.controller.js"
const router=express.Router()
router.post('/user',createUser)
router.get('/user',getUsers)
router.get('/user/:id',getById)
router.delete('/user/:id',deletUser)
router.put('/user/:id',updateUser)
router.patch('/user/:id',editsalaire)

export default router