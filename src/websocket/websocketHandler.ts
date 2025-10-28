import { Server as HTTPServer } from 'http';
import { WebSocketServer } from 'ws';
import { WebSocketManager } from './websocketManager';

let wsManager: WebSocketManager | null = null;

export function initializeWebSocket(server: HTTPServer): WebSocketManager {
  const wss = new WebSocketServer({
    server,
    path: '/ws',
  });

  wsManager = new WebSocketManager(wss);
  wsManager.initialize();

  console.log('WebSocket server initialized on path: /ws');

  return wsManager;
}

export function getWebSocketManager(): WebSocketManager {
  if (!wsManager) {
    throw new Error('WebSocket manager not initialized');
  }
  return wsManager;
}
