const express = require("express");
const { Practicecontroller } = require("../controllers/practicecontroller.jsx");
const { practiceAuth } = require("../Middlewares/practicemiddleware.jsx");
const router = express.Router();
router.get("/:lastname", practiceAuth, Practicecontroller);

module.exports = router;
