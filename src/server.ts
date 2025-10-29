import { createServer } from 'http';
import { app, getLastVersionFileSize } from './app';
import { initializeWebSocket } from "./websocket/websocketHandler";
import { checkFileChangesAndBroadcast } from "./logs/utils/watch-file-for-changes";
import { join } from "path";
import { cwd } from "process";

const PORT = process.env.PORT;

const server = createServer(app);

initializeWebSocket(server);

const waitForInitialization = async (): Promise<void> => {
  return new Promise((resolve) => {
    const checkInit = () => {
      if (getLastVersionFileSize() !== undefined) {
        resolve();
      } else {
        setTimeout(checkInit, 10);
      }
    };
    checkInit();
  });
};


server.listen(PORT, async () => {
  console.log(`Express server listening on port ${PORT}`);
  console.log(`WebSocket server available at ws://localhost:${PORT}/ws`);

  await waitForInitialization();
  checkFileChangesAndBroadcast(join(cwd(), "src/logs/test.log"));
});
