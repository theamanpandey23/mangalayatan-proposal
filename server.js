process.env.NODE_ENV = "production";

const { createServer } = require("node:http");
const next = require("next");

const port = Number(process.env.PORT || 3000);
const app = next({ dev: false, dir: __dirname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  // Passenger intercepts the first listen call and manages the socket.
  createServer(handle).listen(port);
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
