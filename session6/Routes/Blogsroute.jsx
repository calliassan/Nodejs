const express = require("express");
const {
  createNewblog,
  getallBlogs,
  getBlogsbyID,
  deleteBlogsbyId,
} = require("../controllers/blogscontroller.jsx");
const { blogmiddleware } = require("../Middlewares/Bloginputmiddleware.jsx");
const router = express.Router();
router.post("/createnewblog", blogmiddleware, createNewblog);
router.get("/getallblogs", getallBlogs);
router.get("/:getBlogsbyID", getBlogsbyID);
router.delete("/deleteblogsbyid", deleteBlogsbyId);
module.exports = router;
