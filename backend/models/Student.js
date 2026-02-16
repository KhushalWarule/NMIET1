const mongoose = require("mongoose");

const schema = new mongoose.Schema({
 name:String,
 class:String,
 contact:String,
 email:String,
 linkedin:String,
 github:String,
 sgpa:Number,
 attendance:{
  present:Number,
  absent:Number
 }
});

module.exports = mongoose.model("Student",schema);
