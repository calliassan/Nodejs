const secretkey = "12345";

function practiceAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  console.log(authHeader);

  //   if (!authHeader) {
  //     return res.status(401).json({ message: "No auth header" });
  //   }

  //   const token = authHeader.split(" ")[1]; // Bearer abc

  if (authHeader === secretkey) {
    next();
  } else {
    res.status(401).json({ message: "Auth failed" });
  }
}

module.exports = { practiceAuth };
