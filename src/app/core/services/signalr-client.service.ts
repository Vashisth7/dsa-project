import { Injectable, OnDestroy, signal } from '@angular/core';
import { getRuntimeConfig } from '../config/runtime.config';

const RECORD_SEPARATOR = '\x1e';
const RECONNECT_DELAYS_MS = [1000, 2000, 4000, 8000, 15000];

export type HubConnectionState = 'disconnected' | 'connecting' | 'connected';

type EventHandler = (...args: unknown[]) => void;

interface SignalRFrame {
  type?: number;
  target?: string;
  arguments?: unknown[];
  error?: string;
}

/**
 * Lightweight, zero-dependency ASP.NET Core SignalR JSON Hub Protocol (v1) client over WebSocket.
 * Works directly with app.MapHub<CommunityHub>("/hubs/community").
 */
@Injectable({ providedIn: 'root' })
export class SignalRClientService implements OnDestroy {
  readonly state = signal<HubConnectionState>('disconnected');

  private socket: WebSocket | null = null;
  private handshakeComplete = false;
  private reconnectAttempt = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private currentToken: string | null = null;
  private intentionallyClosed = true;
  private invocationCounter = 1;
  private readonly handlers = new Map<string, Set<EventHandler>>();

  on(target: string, handler: EventHandler): () => void {
    const key = target.toLowerCase();
    let set = this.handlers.get(key);
    if (!set) {
      set = new Set();
      this.handlers.set(key, set);
    }
    set.add(handler);
    return () => {
      set?.delete(handler);
    };
  }

  connect(accessToken: string | null): void {
    const tokenChanged = this.currentToken !== accessToken;
    this.currentToken = accessToken;
    this.intentionallyClosed = false;

    if (this.socket && !tokenChanged && (this.state() === 'connected' || this.state() === 'connecting')) {
      return;
    }

    this.closeSocketOnly();
    this.openWebSocket();
  }

  disconnect(): void {
    this.intentionallyClosed = true;
    this.clearTimers();
    this.closeSocketOnly();
    this.state.set('disconnected');
  }

  invoke(target: string, ...args: unknown[]): void {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN || !this.handshakeComplete) {
      return;
    }
    const frame = {
      type: 1,
      invocationId: String(this.invocationCounter++),
      target,
      arguments: args,
    };
    this.socket.send(JSON.stringify(frame) + RECORD_SEPARATOR);
  }

  ngOnDestroy(): void {
    this.disconnect();
  }

  private openWebSocket(): void {
    if (typeof WebSocket === 'undefined') {
      this.state.set('disconnected');
      return;
    }

    this.state.set('connecting');
    this.handshakeComplete = false;

    const { hubUrl } = getRuntimeConfig();
    const wsUrl = this.buildWebSocketUrl(hubUrl, this.currentToken);

    try {
      const ws = new WebSocket(wsUrl);
      this.socket = ws;

      ws.onopen = () => {
        ws.send(JSON.stringify({ protocol: 'json', version: 1 }) + RECORD_SEPARATOR);
      };

      ws.onmessage = (event: MessageEvent) => {
        if (typeof event.data !== 'string') return;
        this.handleRawData(event.data);
      };

      ws.onerror = () => {
        // Error is followed by onclose which handles reconnect
      };

      ws.onclose = () => {
        this.handshakeComplete = false;
        this.stopPing();
        if (this.socket === ws) {
          this.socket = null;
        }
        this.state.set('disconnected');
        if (!this.intentionallyClosed) {
          this.scheduleReconnect();
        }
      };
    } catch {
      this.state.set('disconnected');
      if (!this.intentionallyClosed) {
        this.scheduleReconnect();
      }
    }
  }

  private handleRawData(raw: string): void {
    const chunks = raw.split(RECORD_SEPARATOR).filter((c) => c.length > 0);
    for (const chunk of chunks) {
      let frame: SignalRFrame;
      try {
        frame = JSON.parse(chunk) as SignalRFrame;
      } catch {
        continue;
      }

      if (!this.handshakeComplete) {
        if (frame.error) {
          this.closeSocketOnly();
          this.state.set('disconnected');
          return;
        }
        this.handshakeComplete = true;
        this.reconnectAttempt = 0;
        this.state.set('connected');
        this.startPing();
        continue;
      }

      // type 1 = Invocation, type 6 = Ping
      if (frame.type === 1 && frame.target) {
        const key = frame.target.toLowerCase();
        const handlers = this.handlers.get(key);
        if (handlers) {
          const args = Array.isArray(frame.arguments) ? frame.arguments : [];
          for (const handler of handlers) {
            handler(...args);
          }
        }
      } else if (frame.type === 7) {
        // Close frame from server
        this.closeSocketOnly();
      }
    }
  }

  private buildWebSocketUrl(hubUrl: string, token: string | null): string {
    const wsBase = hubUrl.replace(/^http:\/\//i, 'ws://').replace(/^https:\/\//i, 'wss://');
    if (!token) return wsBase;
    const sep = wsBase.includes('?') ? '&' : '?';
    return `${wsBase}${sep}access_token=${encodeURIComponent(token)}`;
  }

  private startPing(): void {
    this.stopPing();
    this.pingTimer = setInterval(() => {
      if (this.socket && this.socket.readyState === WebSocket.OPEN && this.handshakeComplete) {
        this.socket.send(JSON.stringify({ type: 6 }) + RECORD_SEPARATOR);
      }
    }, 15000);
  }

  private stopPing(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    const delay = RECONNECT_DELAYS_MS[Math.min(this.reconnectAttempt, RECONNECT_DELAYS_MS.length - 1)];
    this.reconnectAttempt++;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (!this.intentionallyClosed) {
        this.openWebSocket();
      }
    }, delay);
  }

  private clearTimers(): void {
    this.stopPing();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private closeSocketOnly(): void {
    this.stopPing();
    if (this.socket) {
      const ws = this.socket;
      this.socket = null;
      ws.onopen = null;
      ws.onmessage = null;
      ws.onerror = null;
      ws.onclose = null;
      try {
        ws.close();
      } catch {
        // Ignore close errors
      }
    }
  }
}
