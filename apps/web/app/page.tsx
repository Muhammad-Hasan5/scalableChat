"use client";

import classes from "./page.module.css";
import { useSocket } from "./context/socketProvider";
import { useState } from "react";

export default function Page() {
  const { sendMessage } = useSocket();
  const [message, setMessage] = useState("");
  return (
    <>
      <div>
        <h1>All messages will appear here</h1>
      </div>
      <div>
        <input
          type="text"
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type here"
          className={classes["chat-input"]}
        />
        <button
          onClick={(e) => sendMessage(message)}
          className={classes["button"]}
        >
          Send
        </button>
      </div>
    </>
  );
}
