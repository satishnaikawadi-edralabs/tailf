import { createServer } from 'http';
import { app } from './app';
import { getLastTenLinesOfFileV2 } from "./logs/utils/get-last-10-lines";
import { initializeWebSocket } from "./websocket/websocketHandler";

const PORT = process.env.PORT;

// Create HTTP server
const server = createServer(app);

// Initialize WebSocket server
initializeWebSocket(server);

// Start server
server.listen(PORT, async () => {
  console.log(`Express server listening on port ${PORT}`);
  console.log(`WebSocket server available at ws://localhost:${PORT}/ws`);

  const lines = await getLastTenLinesOfFileV2("src/logs/test.log");
  for (const line of lines) {
    console.log(line);
  }
});
