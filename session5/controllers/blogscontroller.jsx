const blogmodel = require("../models/blogsmodel.jsx");
async function createNewblog(req, res) {
  const reqbody = req.body;
  const { title, content, author } = reqbody;
  const blogobj = new blogmodel({ title, content, author });
  try {
    const response = await blogobj.save();
    res.status(201).json({ message: "created successfully", data: response });
  } catch (err) {
    res.status(501).json({ message: "Error", error: err });
  }
}
async function getallBlogs(req, res) {
  try {
    const response = await blogmodel.find({});
    res.status(201).json({ message: "found successfully", data: response });
  } catch (err) {
    res.status(500).json({ message: "error fetching blogs", error: err });
  }
}
async function getBlogsbyID(req, res) {
  try {
    const requestparams = req.params.getBlogsbyID;
    console.log(requestparams);
    const response = await blogmodel.find({ _id: requestparams });
    res.status(200).json({ message: "fetched successfully", data: response });
  } catch (err) {
    res.status(500).json({ message: "error in fetching", error: err });
  }
}
function deleteBlogsbyId(req, res) {}

module.exports = { createNewblog, getallBlogs, getBlogsbyID, deleteBlogsbyId };
