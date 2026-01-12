const express = require("express");
const { getUserbycity } = require("../controllers/activitycontroller.jsx");
const { Homeresponse } = require("../controllers/Homecontrollers.jsx");
const router = express.Router();
router.get("/", Homeresponse);
module.exports = router;
