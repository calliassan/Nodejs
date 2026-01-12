const secret_key = "1234";
function Authmiddleware(req, res, next) {
  const getheaders = req.headers;
  console.log(getheaders);
  const getauth = getheaders.authorization;
  if (getauth === secret_key) {
    next();
  } else {
    res.status(401).json({ message: "unauthorized" });
  }
}
module.exports = { Authmiddleware };
