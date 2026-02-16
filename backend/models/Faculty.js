const mongoose = require("mongoose");

const schema = new mongoose.Schema({
 name:String,
 designation:String,
 photo:String,
 department:String
});

module.exports = mongoose.model("Faculty",schema);
