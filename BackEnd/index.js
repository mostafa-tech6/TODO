// init libraries
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());

async function connectDB() {
    const uri = process.env.MONGO_URL;
    if (!uri) {
        throw new Error("MONGO_URL is not defined");
    }
    await mongoose.connect(uri);
    console.log("MongoDB connected");
}
const todosRouters = require("./Routes/todo.route");

app.use("/todo", todosRouters);


connectDB()
    .then(() => app.listen(process.env.PORT))
    .catch((err) => {
        console.error("DB connection failed:", err.message);
        process.exit(1);
    });
