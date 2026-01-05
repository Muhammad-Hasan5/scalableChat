import { Server } from "socket.io";

export class SocketServer {
  private _io: Server;

  constructor() {
    console.log("Init socket.io");
    
    this._io = new Server();
  }

  get io() {
    return this._io;
  }
}
