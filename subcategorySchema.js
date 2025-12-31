 const mongoose = require("mongoose")

 const subcategorymain = mongoose.Schema({
    name:{
        type: String
    }
 })

const subcategory  =  mongoose.model("subcategory",subcategorymain)
module.exports={subcategory}