require('dotenv').config();
const mongoose = require("mongoose")
const uri = process.env.MONGO_URI
// console.log(uri)

function connectDB() {
    mongoose.connect(uri)
        .then(() => console.log("MongoDB Connected"))
        .catch((err) => console.log(err))
}
module.exports = { connectDB}