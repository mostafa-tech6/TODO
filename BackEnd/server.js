// init libraries
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
app.use(cors());
app.use(express.json());

const todosRouters = require("./todo/Routes/todo.route");
app.use("/todo", todosRouters);



async function connectDB() {
const uri = process.env.MONGO_URL;
    if (!uri) {
        throw new Error("MONGO_URL is not defined");
    }
    await mongoose.connect(uri);
    console.log("MongoDB connected");
}
connectDB()
    .then(() => app.listen(process.env.PORT))
    .catch((err) => {
        console.error("DB connection failed:", err.message);
        process.exit(1);
    });
