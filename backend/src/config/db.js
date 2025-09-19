import mongoose from "mongoose"

export const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB Connected Succesfully")
    }catch(error){
        console.log("Error in connecting the MongoDB",error)
        process.exit(1) /// 1 means exit with failure
    }
}