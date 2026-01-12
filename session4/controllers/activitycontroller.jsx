const userdata = require("../userdata.json");
/*get users by country query-params*/

function getAllusers(req, res) {
  res.json(userdata);
}

function getUsersbycountry(req, res) {
  const queries = req.query;
  const filtereddata = userdata.data.filter(
    (user) => user.location.country === queries.country
  );
  res.json({ data: filtereddata, size: filtereddata.length });
}

/*get users by gender -queryparams*/

function getUsersbygender(req, res) {
  const queries = req.query;
  const filtereddata = userdata.data.filter(
    (user) => user.gender === queries.gender
  );
  res.json({ data: filtereddata, size: filtereddata.length });
}

/*get users by firstname-Route Params*/

function getUsersbyFirstname(req, res) {
  const routeparams = req.params;
  const queriedFirstname = routeparams.firstname;
  const filtereddata = userdata.data.filter(
    (user) => user.name.first === queriedFirstname
  );
  res.json({ data: filtereddata, size: filtereddata.length });
}

/*get users by country -Route params */

function getUserbycity(req, res) {
  const queryparams = req.params;
  const filtereddata = userdata.data.filter(
    (user) => user.location.city === queryparams.city
  );
  res.json({ data: filtereddata, size: filtereddata.length });
}

module.exports = {
  getUserbycity,
  getUsersbyFirstname,
  getUsersbygender,
  getUsersbycountry,
  getAllusers,
};
