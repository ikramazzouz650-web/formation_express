import express from "express"
import Post from "./../models/post.model.js"
import User from "../models/user.model.js"
export const createPost=async (req,res) => {
    try {
        const {title,content,userId}=req.body
        if (!title || !content || !userId) {
            return res.status(400).json({error:"title,content and userId are required"})
        }
        const user=await User.findById(userId)
         if (!user) {
             return res.status(400).json({error:"user not found"})
         }
         const post=await Post.create({
         title,
         content,
         user:userId
         })
         return res.status(201).json({message:"created succ",post})
         

    } catch (error) {
        res.status(500).json({error:error.message})
    }
}


export const getAlPost=async (req,res) => {
    try {
      
         const posts=await Post.find().populate("user","-password")
         return res.status(200).json({message:"all posts",posts})
         

    } catch (error) {
        res.status(500).json({error:error.message})
    }
}
export const getUsersPost=async (req,res) => {
    try {
      const{userId}=req.params
          if (!userId) {
           return res.status(400).json({error:"id is required"}) 
          }
          const user=await User.findById(userId).select("-password ")
          if (!user) {
            return res.status(404).json({error:"user not found"})
          }

          const posts=await Post.find({user:userId}).populate("user","nom email")
          res.status(200).json({posts,user})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

