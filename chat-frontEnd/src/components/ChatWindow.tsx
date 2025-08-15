import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function ChatWindow({ username }: { username: string }) {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto border rounded shadow-lg bg-white">
      {/* Header */}
      <div className="bg-blue-500 text-white p-4 text-lg font-bold">
        Chat - {username}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
        <MessageList messages={[]} />
      </div>

      {/* Input */}
      <div className="p-4 border-t">
        <MessageInput onSend={function (text: string): void {
                  throw new Error("Function not implemented.");
              } } />
      </div>
    </div>
  );
}
