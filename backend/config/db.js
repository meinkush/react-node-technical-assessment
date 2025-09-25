import mongoose from "mongoose";
import dbconnect from 'mongodb-ci'


export const connectDB = async () =>{
    await mongoose.connect(process.env.MONGO_URL).then(()=>{
        console.log('DB connected') ;
        dbconnect();
    })
}