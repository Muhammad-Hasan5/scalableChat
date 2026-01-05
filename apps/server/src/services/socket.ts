import { Server } from "socket.io";
import { Redis } from "ioredis";

const pub = new Redis(process.env.REDIS_URL as string);
const sub = new Redis(process.env.REDIS_URL as string);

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
        await pub.publish("MESSAGES", JSON.stringify(message));
      });
    });

    sub.on("messages", (channel: string, message: string) => {
      if(channel === "MESSAGES"){
        io.emit("messages", message)
      }
    })
  }

  get io() {
    return this._io;
  }
}
