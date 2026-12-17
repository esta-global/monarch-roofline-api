const mongoose = require("mongoose")

function connectDB (){
    return mongoose.connect(process.env.LOCAL_MONGO_URI).then(console.log("database connected sucessfully")).catch((err)=>console.log('mongodb connection error' , err))
}

module.exports = connectDB