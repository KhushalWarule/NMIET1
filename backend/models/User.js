const mongoose = require("mongoose");

const schema = new mongoose.Schema({
 name:String,
 email:String,
 password:String,
 role:String,
 department:String
});

module.exports = mongoose.model("User",schema);
