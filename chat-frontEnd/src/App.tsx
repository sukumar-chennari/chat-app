import React, { useEffect, useState } from "react";
import { connectToServer, sendMessage } from "./socket";

export default function App() {
  const [messages, setMessages] = useState<{ username: string; text: string }[]>([]);
  const [username, setUsername] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    connectToServer((msg) => {
      setMessages((prev) => [...prev, msg]);
    });
  }, []);

  const handleSend = () => {
    if (input.trim() && username.trim()) {
      sendMessage(username, input);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Username Input */}
      {!username && (
        <div className="p-4 bg-gray-200">
          <input
            type="text"
            placeholder="Enter your name..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 my-1 rounded ${
              msg.username === username ? "bg-blue-500 text-white" : "bg-white"
            }`}
          >
            <strong>{msg.username}: </strong>
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      {username && (
        <div className="p-4 bg-gray-200 flex">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border p-2 rounded"
          />
          <button
            onClick={handleSend}
            className="ml-2 px-4 py-2 bg-green-500 text-white rounded"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
