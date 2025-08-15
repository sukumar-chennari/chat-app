const { WebSocketServer } = require('ws');
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("WebSocket server is running");
});

const wss = new WebSocketServer({ server });

wss.on('connection', (socket) => {
  console.log('New client connected');

  socket.on('message', (message) => {
    const data = JSON.parse(message.toString());
    console.log('Received:', data);

    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(JSON.stringify(data));
      }
    });
  });

  socket.on('close', () => {
    console.log('Client disconnected');
  });
});

server.listen(5000, () => {
  console.log('🚀 Server running on http://localhost:5000');
});
