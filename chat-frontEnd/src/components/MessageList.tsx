import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MessageBubble from "./MessageBubble";

import type { Message } from "../type";

type Props = {
  messages: Message[];
  isTyping?: boolean;
};

export default function MessageList({ messages, isTyping }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-100">
      {messages.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No messages yet</p>
      ) : (
        messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            text={msg.text}
            sender={msg.sender}
            time={msg.time}
            username={msg.username}
          />
        ))
      )}

      {isTyping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, repeat: Infinity, repeatType: "mirror" }}
          className="flex items-center space-x-2"
        >
          <div className="bg-gray-300 text-black px-3 py-2 rounded-lg">Typing...</div>
        </motion.div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
