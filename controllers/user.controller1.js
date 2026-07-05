
import User from "../models/user.model.js";
export const getUsers = async (req,res)=>{
    try{

        const users = await User.find()

        res.status(200).json({
            message:"success",
            users:users
        })

    }catch(error){
        res.status(500).json({
            message:"error",
            error:error.message
        })
    }
}
//recuperer l utilisatateur qui a tel nom
// export const findUser=(req,res)=>{
//     const{nom}=req.query
//     if (nom) {
//         let filtredusers=users.find(user=>{
//             user.nom.includes(nom)
//         })
//         return res.status(200).json({message:"success",data:filtredusers})
//     }
//     res.status(200).json({message:"Voici les users",users:users})}




export const createUser = async (req,res)=>{
    try{

        const {nom,email,country,salaire}=req.body

        const newUser = new User({
            nom,
            email,
            country,
            salaire
        })

        const savedUser = await newUser.save()

        res.status(201).json({
            message:"user created",
            user:savedUser
        })

    }catch(error){
        res.status(500).json({
            message:"error",
            error:error.message
        })
    }
}






export const deletUser = async (req,res)=>{
    try{

        const id = req.params.id;

        const deletedUser = await User.findByIdAndDelete(id);

        if(!deletedUser){
            return res.status(404).json({
                message:"user not found"
            })
        }

        res.status(200).json({
            message:"user deleted successfully",
            user:deletedUser
        })

    }catch(error){
        res.status(500).json({
            message:"server error",
            error:error.message
        })
    }
}


export const editputUser = async (req,res)=>{
    try{

        const id = req.params.id;

        const {nom,email,country} = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            {nom,email,country},
            {
                new:true, // retourne les nouvelles données
                runValidators:true
            }
        )

        if(!updatedUser){
            return res.status(404).json({
                message:"user not found"
            })
        }

        res.status(200).json({
            message:"user updated",
            user:updatedUser
        })

    }catch(error){
        res.status(500).json({
            message:"error",
            error:error.message
        })
    }
}
export const editpatchUser = async (req,res)=>{
    try{

        const id = req.params.id;

        const {salaire} = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            id,
            {salaire},
            {
                new:true,
                runValidators:true
            }
        )

        if(!updatedUser){
            return res.status(404).json({
                message:"user not found"
            })
        }

        res.status(200).json({
            message:"salary updated",
            user:updatedUser
        })

    }catch(error){
        res.status(500).json({
            message:"error",
            error:error.message
        })
    }
}