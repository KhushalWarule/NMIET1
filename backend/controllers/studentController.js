const Student = require("../models/Student.js");

exports.getStudent = async(req,res)=>{
 const data = await Student.findById(req.params.id);
 res.json(data);
};

exports.updateStudent = async(req,res)=>{
 const data = await Student.findByIdAndUpdate(req.params.id,req.body,{new:true});
 res.json(data);
};

exports.deleteStudent = async(req,res)=>{
 await Student.findByIdAndDelete(req.params.id);
 res.json({msg:"Deleted"});
};
