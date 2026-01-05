"use client";

import React, { useCallback, useContext, useEffect, useState } from "react";
import io, { Socket } from "socket.io-client";

interface SocketProviderProps {
  children?: React.ReactNode;
}

interface ISocketContext {
  sendMessage: (msg: string) => any;
}

const socketContext = React.createContext<ISocketContext | null>(null);

export const useSocket = () => {
  const state = useContext(socketContext);
  if (!state) {
    throw new Error("state is undefined");
  }
  return state;
};

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket>();

  const sendMessage: ISocketContext["sendMessage"] = useCallback(
    (msg) => {
      console.log("send Message", msg);
      if (socket) {
        socket.emit("event:message", { message: msg });
      }
    },
    [socket]
  );

  const onMessageRec = useCallback((msg: string) => {
    console.log("From server msg received",msg);
  }, [])

  useEffect(() => {
    const _socket = io("http://localhost:8000");
    _socket.on("messages", onMessageRec)
    setSocket(_socket);

    return () => {
      _socket.disconnect();
      _socket.off("messages", onMessageRec)
      setSocket(undefined);
    };
  }, []);

  return (
    <socketContext.Provider value={{ sendMessage }}>
      {children}
    </socketContext.Provider>
  );
};
