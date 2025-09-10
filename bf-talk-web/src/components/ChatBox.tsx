"use client";
import { useState } from "react";
import Recorder from "./Recorder";
import MessageBubble from "./MessageBubble";

type Message = { text: string; sender: "user" | "system" };

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
  };

  return (
    <div className="flex flex-col flex-1 p-4 gap-2">
      <div className="flex-1 overflow-y-auto border rounded p-2">
        {messages.map((msg, i) => (
          <MessageBubble key={i} {...msg} />
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded p-2"
          placeholder="메시지를 입력하세요"
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-4 rounded">
          Send
        </button>
        <Recorder onResult={(text) => setMessages([...messages, { text, sender: "user" }])} />
      </div>
    </div>
  );
}
