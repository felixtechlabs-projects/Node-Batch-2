const http = require('http'); // import statement
const app = require("./app");

http.createServer(app).listen(3000);