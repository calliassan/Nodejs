const practicefilter = require("../userdata.json");
function Practicecontroller(req, res) {
  const paramsdata = req.params;
  console.log(paramsdata);
  const extractedparam = paramsdata.lastname;
  console.log(extractedparam);
  const filtereddata = practicefilter.data.filter(
    (user) => user.name.last === extractedparam
  );
  res.status(200).json({ data: filtereddata, message: "take it" });
}
module.exports = { Practicecontroller };
