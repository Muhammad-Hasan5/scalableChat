import { Server } from "socket.io";

export class SocketServer {
  private _io: Server;

  constructor() {
    console.log("Init socket.io");

    this._io = new Server({
      cors: {
        allowedHeaders: ["*"],
        origin: "*",
      },
    });
  }

  public initListeners() {
    const io = this._io;
    io.on("connect", async (socket) => {
      console.log("New socket connection established", socket.id);
      socket.on("event:message", async ({ message }: { message: string }) => {
        console.log("new message recieved", message);
      });
    });
  }

  get io() {
    return this._io;
  }
}
