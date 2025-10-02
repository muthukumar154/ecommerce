// mongodb+srv://debugdaemonk:Admin123@ecom.qtfpw9z.mongodb.net//
import mongoose from 'mongoose';

export const dbConnection = async () => {
    try {
        const connect = await mongoose.connect("mongodb+srv://debugdaemonk:Admin123@ecom.qtfpw9z.mongodb.net/ecom")
        console.log("Mongodb connected sucessfully");
        
    } catch (err) {
        console.log("Mongoose error", err);
        process.exist(1)
    }
}