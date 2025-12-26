import mongoose from "mongoose"

export const connectDB = async()=>{
    await  mongoose.connect('mongodb+srv://greatstack:33858627@cluster0.oaenjed.mongodb.net/finaltry').then (()=>console.log("DB Connected"));
}