import { motion } from "framer-motion";

type Props = {
  text: string;
  sender: "me" | "other";
  time: string;
  username?: string | null;
};

export default function MessageBubble({ text, sender, time, username }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex flex-col ${sender === "me" ? "items-end" : "items-start"}`}
    >
      {sender === "other" && username && (
        <span className="text-xs text-gray-500 mb-1">{username}</span>
      )}
      <div
        className={`max-w-xs p-3 rounded-lg shadow ${
          sender === "me"
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-gray-300 text-black rounded-bl-none"
        }`}
      >
        {text}
      </div>
      <span className="text-xs text-gray-400 mt-1">{time}</span>
    </motion.div>
  );
}
