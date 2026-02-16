const router=require("express").Router();
const c=require("../controllers/facultyController");

router.get("/",c.getAllFaculty);
router.get("/:id",c.getFaculty);

module.exports=router;

