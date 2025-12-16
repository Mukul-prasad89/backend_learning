const mongoose = require("mongoose");

const connectDb = async () =>{
    try{
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Connected to the database successfully");
    }
    catch (err){
        console.log("Error connecting to the database",err);
        process.exit(1);
    }
} 

module.exports = connectDb;