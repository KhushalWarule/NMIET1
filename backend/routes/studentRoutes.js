const router=require("express").Router();
const c=require("../controllers/studentController");
const auth=require("../middleware/authMiddleware");

router.get("/:id",auth(),c.getStudent);
router.put("/:id",auth(["student","admin"]),c.updateStudent);
router.delete("/:id",auth(["admin"]),c.deleteStudent);

module.exports=router;
