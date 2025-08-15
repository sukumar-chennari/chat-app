let socket: WebSocket;

export function connectToServer(onMessage: (msg: any) => void) {
  socket = new WebSocket("ws://localhost:5000");

  socket.onopen = () => {
    console.log("✅ Connected to WebSocket server");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onMessage(data);
  };

  socket.onclose = () => {
    console.log("❌ Disconnected from server");
  };
}

export function sendMessage(username: string, text: string) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ username, text }));
  }
}
