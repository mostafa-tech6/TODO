// init libraries 
const express = require('express');
const cors =require('cors');
const mongoose =require('mongoose');
require('dotenv').config()
const app = express();
app.use(cors());

mongoose.connect('')


async function connectDB() {
    const uri = process.env.MONGO_URL;
    if(!uri) {
        throw new Error('MONGO_URL is not defined');
    }
    await mongoose.connect(uri);
    console.log('MongoDB connected')
}

connectDB().then(()=> app.listen(3000))
.catch((err)=> {
    console.error('DB connection failed:', err.message);
    process.exit(1);
})