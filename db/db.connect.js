const mongoose = require("mongoose")
require("dotenv").config();

const mongoUrl = process.env.MONGODB;

const initaizationdatabase = async () =>{
  await mongoose.connect(mongoUrl)
  .then(() => {
    console.log("connected to database")
  })
  .catch((error) => {
    console.log("error while connect to database", error)
  })
}

module.exports = {initaizationdatabase}