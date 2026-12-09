const mongoose = require('mongoose');
let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Is Required"],
        minlength:[3,"Atleast 3 characters needed"]
    },
    age:{
        type:Number,
        required:[true,"Age Is Required"],
        min:[16,"Minimum age should be 16"]
    },
    email:{
        type:String,
        unique:[true,"Email Already Registered"],
        required:[true,"Email Is Required"]
    },
    password:{
        type:String,
        required:[true,"Password Is Required"],
        minlength:[3,"Minimum 8 characters are required"]
    },
    height:{
        type:Number,
        required:[true,"Height Is Required"]
    },
    weight:{
        type:Number,
        required:[true,"Weight Is Required"]
    },
    role:{
        type:String,
        required:[true,"Role field Is Required"],
        enum:["user","admin"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema);

module.exports = userModel;