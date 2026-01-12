const express = require("express");
const {
  getUserbycity,
  getUsersbyFirstname,
  getUsersbygender,
  getAllusers,
} = require("../controllers/activitycontroller.jsx");
const router = express.Router();

/*Below two cant be called at once coz of similar params */
// router.get("/:city", getUserbycity);
// router.get("/:firstname", getUsersbyFirstname);

/*remainings*/
router.get("/search", getUsersbygender);
router.get("/", getAllusers);

module.exports = router;
