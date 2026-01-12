const http = require("http");
const { json } = require("stream/consumers");
const port = 8089;
const server = http.createServer((req, res) => {
  const url = req.url;
  console.log("request received", req.url);
  if (url === "/") {
    res.write("Home page");
    res.end(`\nHello from nodejs`);
  } else if (url === "/cat") {
    const details = {
      name: "pumpkin",
      address: "bangalore",
      owner: "Ashish",
    };
    res.writeHead(200, { "Content-Type": "application.json" });
    res.end(JSON.stringify(details));
  } else {
    res.write("Done with request of cat");
    res.end(`\nDone bye bye`);
  }
});
server.listen(port, () => {
  console.log("server is running at port", port);
});
