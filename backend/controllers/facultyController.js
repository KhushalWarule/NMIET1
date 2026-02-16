const Faculty = require("../models/Faculty.js");

exports.getAllFaculty = async(req,res)=>{
 const list = await Faculty.find();
 res.json(list);
};

exports.getFaculty = async(req,res)=>{
 const f = await Faculty.findById(req.params.id);
 res.json(f);
};
