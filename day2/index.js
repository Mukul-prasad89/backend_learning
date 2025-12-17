const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

/* Middleware */
app.use(express.json());
app.use(express.static("public"));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* DB Connection */
connectDB();

/* Routes */
app.get("/", (req, res) => {
  res.send("API is running...");
});

/* Server */
const PORT = process.env.PORT ;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/api/posts",require("./routes/todo.js"));
