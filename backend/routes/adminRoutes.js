
const router=require("express").Router();
const c=require("../controllers/adminController");
const auth=require("../middleware/authMiddleware");

router.get("/stats",auth(["admin","principal"]),c.stats);

module.exports=router;
