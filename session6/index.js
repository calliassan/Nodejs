const express = require("express");
const dotEnv = require("dotenv");
dotEnv.config();
const PORT = process.env.SERVER_PORT;

const mongoose = require("mongoose");
const mongoserver = process.env.MONGODB_URL;
const server = express();
const userdata = require("./userdata.json");
const Activityroutes = require("./Routes/Activityroutes.jsx");
const Homeroutes = require("./Routes/homeroute.jsx");
const { Homeresponse } = require("./controllers/Homecontrollers.jsx");
const {
  getUserbycity,
  getUsersbyFirstname,
  getUsersbygender,
} = require("./controllers/activitycontroller.jsx");
const blogsroute = require("./Routes/Blogsroute.jsx");
const practiceroute = require("./Routes/practiceroute.jsx");
server.use(express.json());

server.use("/api/v1/users", Activityroutes);
server.use("/", Homeroutes);
// server.post("/", (req, res) => {
//   res.send("We are sending info from server");
// });
// server.get("/fitness", (req, res) => {
//   const fitnessdata = {
//     name: "Ashish",
//     age: "34",
//     trains: "calisthnenics",
//   };
//   res.json(fitnessdata);
// });
// /*get all users*/
// server.get("/api/v1/users", (req, res) => {
//   res.json(userdata);
// });

/*kept below just like that*/

// /*get users by country query-params*/
// // server.get("/api/v1/users/search", (req, res) => {
// //   const queries = req.query;
// //   const filtereddata = userdata.data.filter(
// //     (user) => user.location.country === queries.country
// //   );
// //   res.json({ data: filtereddata, size: filtereddata.length });
// // });

server.use("/api/v1/blogs", blogsroute);
server.use("/api/v1/practice", practiceroute);
mongoose
  .connect(mongoserver)
  .then(() => {
    console.log("Mongoose connected successfully");
  })
  .catch((err) => {
    console.log("connection error", err);
  });

server.listen(PORT, () => {
  console.log("server is listening at port", PORT);
});
