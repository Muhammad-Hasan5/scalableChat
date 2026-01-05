import { createServer } from "http";
import { SocketServer } from "./services/socket.js";

export function init() {
  const httpServer = createServer();
  const PORT = process.env.PORT ? process.env.PORT : 8000;

  const socketServer = new SocketServer()
  socketServer.io.attach(httpServer)

  httpServer.listen(PORT, () => {
    console.log("Http Server is listening on port", PORT);
  });

  socketServer.initListeners()
}

init()