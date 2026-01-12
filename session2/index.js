const express = require("express");
const PORT = 8089;
const server = express();
const userdata = require("./userdata.json");
const { Homeresponse } = require("./controllers/Homecontrollers.jsx");
const {
  getUserbycity,
  getUsersbyFirstname,
  getUsersbygender,
} = require("./controllers/activitycontroller.jsx");
server.get("/", Homeresponse);
server.post("/", (req, res) => {
  res.send("We are sending info from server");
});
server.get("/fitness", (req, res) => {
  const fitnessdata = {
    name: "Ashish",
    age: "34",
    trains: "calisthnenics",
  };
  res.json(fitnessdata);
});
/*get all users*/
server.get("/api/v1/users", (req, res) => {
  res.json(userdata);
});

/*get users by country query-params*/
// server.get("/api/v1/users/search", (req, res) => {
//   const queries = req.query;
//   const filtereddata = userdata.data.filter(
//     (user) => user.location.country === queries.country
//   );
//   res.json({ data: filtereddata, size: filtereddata.length });
// });

/*get users by gender -queryparams*/

server.get("/api/v1/users/search", getUsersbygender);

/*get users by firstname-Route Params*/

server.get("/api/v1/users/:firstname", getUsersbyFirstname);

/*get users by country -Route params */

server.get("/api/v1/users/:city", getUserbycity);
server.listen(PORT, () => {
  console.log("server is listening at port", PORT);
});
