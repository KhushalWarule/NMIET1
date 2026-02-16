const Student = require("../models/Student.js");
const Faculty = require("../models/Faculty.js");

exports.stats = async(req,res)=>{
 const students = await Student.countDocuments();
 const faculty = await Faculty.countDocuments();

 res.json({
  departments:18,
  students,
  faculty,
  attendance:82
 });
};
