const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

router.get("/profile", auth, async (req,res)=>{
  res.json({ id:req.user.id, name:req.user.name, email:req.user.email, role:req.user.role });
});

module.exports = router;
