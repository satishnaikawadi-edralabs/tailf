import WebSocket from 'ws';
import { v4 as uuidv4 } from 'uuid';
import { ExtendedWebSocket, BroadcastMessage } from './types';

export class WebSocketManager {
  private wss: WebSocket.Server;
  private clients: Map<string, ExtendedWebSocket>;

  constructor(wss: WebSocket.Server) {
    this.wss = wss;
    this.clients = new Map();
  }


  public initialize(): void {
    this.wss.on('connection', (ws: WebSocket) => {
      this.handleConnection(ws);
    });

    console.log('WebSocket manager initialized');
  }


  private handleConnection(ws: WebSocket): void {
    const client = ws as ExtendedWebSocket;
    client.id = uuidv4();

    this.clients.set(client.id, client);

    console.log(`Client connected: ${client.id}`);

    client.on('close', () => {
      this.handleDisconnection(client);
    });

    client.on('error', (error) => {
      console.error(`WebSocket error for client ${client.id}:`, error);
    });
  }


  private handleDisconnection(client: ExtendedWebSocket): void {
    console.log(`Client disconnected: ${client.id}`);
    this.clients.delete(client.id);
  }

  public broadcastToAll(data: any): void {
    const message: BroadcastMessage = {
      type: 'broadcast',
      data,
    };

    let successCount = 0;
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
        successCount++;
      }
    });

    console.log(`Broadcast sent to ${successCount} clients`);
  }
}
