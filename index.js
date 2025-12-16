require("dotenv").config();
const express = require("express");
const connectDb = require("./config/db.js");

const PORT = process.env.PORT || 4000;



const app = express();
app.use(express.json());

app.listen(PORT,() =>{
    console.log(`server is running on port ${PORT}`);  
})

app.get("/",(req,res) =>{
    res.send("Hi Madhavi kesi ho?");
})


app.use("/api/v1",require("./routes/todo"));
connectDb();

