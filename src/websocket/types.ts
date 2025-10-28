import WebSocket from 'ws';

export interface ExtendedWebSocket extends WebSocket {
  id: string;
}

export interface BroadcastMessage {
  type: 'broadcast';
  data: any;
}
