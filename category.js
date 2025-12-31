const mongoose = require("mongoose")

  const categorymain = mongoose.Schema(
    {
name:{
    type: String
}
    }
)

const category = mongoose.model("category",categorymain)
module.exports = {category};