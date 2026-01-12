const express = require("express");
const {
  createNewblog,
  getallBlogs,
  getBlogsbyID,
  deleteBlogsbyId,
} = require("../controllers/blogscontroller.jsx");
const router = express.Router();
router.post("/createnewblog", createNewblog);
router.get("/getallblogs", getallBlogs);
router.get("/:getBlogsbyID", getBlogsbyID);
router.delete("/deleteblogsbyid", deleteBlogsbyId);
module.exports = router;
