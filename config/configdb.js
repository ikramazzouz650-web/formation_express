import mongoose  from "mongoose";
const  connectDB=async(uri)=>{
    try {
       await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 30000
})
       console.log("acces")
    } catch (error) {
        console.log("error catch config"+error.message)
       throw error
    }

}
export default connectDB