import { createServer } from "http";

export function init() {
  const httpServer = createServer();
  const PORT = process.env.PORT ? process.env.PORT : 8000;
  httpServer.listen(PORT, () => {
    console.log("Http Server is listening on port", PORT);
  });
}

init()