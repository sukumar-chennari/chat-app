type Props = {
  username: string;
};

export default function ChatHeader({ username }: Props) {
  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">ChatApp</h1>
      <span className="text-sm">Logged in as: {username}</span>
    </div>
  );
}
