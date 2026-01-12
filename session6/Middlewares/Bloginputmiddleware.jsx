const { validatebloginput } = require("../Validators/Blogsinoutvalidator.jsx");

function blogmiddleware(req, res, next) {
  const reqbody = req.body;
  const { error, value } = validatebloginput(reqbody);
  if (error) {
    res.status(401).json({ message: "Invalid input from user", error });
  } else {
    next();
  }
}
module.exports = { blogmiddleware };
