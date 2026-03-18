const http = require('http');

http.createServer((req, res) => {
  res.write("Node.js App Deployed using Jenkins!");
  res.end();
}).listen(3000);

console.log("Server running on port 3000");
