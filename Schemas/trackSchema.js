const mongoose = require('mongoose')
let trackSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,"UserId Is Required"]
    },
    foodId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foods",
        required:[true,"FoodId Is Required"]
    },
    date:{
        type:String,
        default:new Date().toLocaleDateString()
    },
    quantity:{
        type:Number,
        requied:[true,"Quantity Is Required"]
    }
},{timestamps:true})

let trackModel = mongoose.model("tracks",trackSchema)

module.exports = trackModel;
