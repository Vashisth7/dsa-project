import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { getRuntimeConfig } from '../config/runtime.config';
import { AuthService } from './auth.service';

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface AiChatResponse {
  reply: string;
  model: string;
  provider?: string;
  remainingToday?: number | null;
}

interface AiUsageResponse {
  usedToday: number;
  dailyLimit: number;
  remainingToday: number;
}

interface AiStatusResponse {
  configured: boolean;
  model: string;
  provider?: string;
  providers?: string[];
}

const STORAGE_KEY = 'placementprep_ai_chat_v1';
const MAX_STORED_MESSAGES = 40;
const MAX_CONTEXT_MESSAGES = 8;

@Injectable({ providedIn: 'root' })
export class AiChatService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly apiBase = () => getRuntimeConfig().apiBaseUrl;

  readonly isOpen = signal(false);
  readonly messages = signal<AiChatMessage[]>(this.loadMessages());
  readonly isSending = signal(false);
  readonly error = signal<string | null>(null);
  readonly isConfigured = signal<boolean | null>(null);
  readonly modelName = signal<string>('openai/gpt-oss-120b');
  readonly providerName = signal<string>('');
  readonly backendReachable = signal<boolean | null>(null);
  readonly dailyLimit = signal<number>(25);
  readonly remainingToday = signal<number | null>(null);

  private statusChecked = false;

  toggle(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  open(): void {
    this.isOpen.set(true);
    if (!this.statusChecked) {
      void this.checkStatus();
    }
    if (this.auth.isLoggedIn()) {
      void this.loadUsage();
    }
  }

  async loadUsage(): Promise<void> {
    if (!this.auth.isLoggedIn()) {
      this.remainingToday.set(null);
      return;
    }
    try {
      const res = await firstValueFrom(
        this.http.get<AiUsageResponse>(`${this.apiBase()}/ai/usage`),
      );
      this.dailyLimit.set(res.dailyLimit);
      this.remainingToday.set(res.remainingToday);
    } catch {
      // Ignore transient usage check errors
    }
  }

  close(): void {
    this.isOpen.set(false);
  }

  async checkStatus(): Promise<void> {
    this.statusChecked = true;
    try {
      const res = await firstValueFrom(
        this.http.get<AiStatusResponse>(`${this.apiBase()}/ai/status`),
      );
      this.isConfigured.set(res.configured);
      this.modelName.set(res.model || 'openai/gpt-oss-120b');
      this.providerName.set(res.provider || '');
      this.backendReachable.set(true);
    } catch {
      this.backendReachable.set(false);
    }
  }

  async sendMessage(rawText: string, context?: string): Promise<void> {
    const text = rawText.trim();
    if (!text || this.isSending()) return;

    if (!this.auth.isLoggedIn()) {
      this.error.set('Please sign in to use the AI Tutor (25 free messages/day per user).');
      return;
    }

    this.error.set(null);

    const userMsg: AiChatMessage = {
      id: this.createId(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    this.messages.update((list) => this.trimStored([...list, userMsg]));
    this.persistMessages();
    this.isSending.set(true);

    const payloadMessages = this.messages()
      .slice(-MAX_CONTEXT_MESSAGES)
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await firstValueFrom(
        this.http.post<AiChatResponse>(`${this.apiBase()}/ai/chat`, {
          messages: payloadMessages,
          context: context?.trim() || undefined,
        }),
      );

      this.isConfigured.set(true);
      this.backendReachable.set(true);
      if (res.model) {
        this.modelName.set(res.model);
      }
      if (res.provider) {
        this.providerName.set(res.provider);
      }
      if (typeof res.remainingToday === 'number') {
        this.remainingToday.set(res.remainingToday);
      }

      const replyMsg: AiChatMessage = {
        id: this.createId(),
        role: 'assistant',
        content: res.reply,
        timestamp: Date.now(),
      };

      this.messages.update((list) => this.trimStored([...list, replyMsg]));
      this.persistMessages();
    } catch (err) {
      this.error.set(this.extractErrorMessage(err));
      if (err instanceof HttpErrorResponse && err.status === 0) {
        this.backendReachable.set(false);
      } else if (err instanceof HttpErrorResponse && err.status === 503) {
        this.isConfigured.set(false);
      }
    } finally {
      this.isSending.set(false);
    }
  }

  clearHistory(): void {
    this.messages.set([]);
    this.error.set(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  private extractErrorMessage(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return 'Cannot reach the backend server. Start PlacementPrep.Api and try again.';
      }
      if (err.error && typeof err.error === 'object' && 'message' in err.error) {
        const msg = (err.error as { message?: unknown }).message;
        if (typeof msg === 'string' && msg.trim()) {
          return msg.trim();
        }
      }
      if (err.status === 401) {
        return 'Please sign in to use the AI Tutor (25 free messages/day per user).';
      }
      if (err.status === 429) {
        return 'Daily limit or rate limit reached. Please try again later.';
      }
    }
    return 'Something went wrong getting a reply. Please try again.';
  }

  private trimStored(list: AiChatMessage[]): AiChatMessage[] {
    return list.length > MAX_STORED_MESSAGES ? list.slice(-MAX_STORED_MESSAGES) : list;
  }

  private createId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  private loadMessages(): AiChatMessage[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (item): item is AiChatMessage =>
            !!item &&
            typeof item === 'object' &&
            typeof (item as AiChatMessage).id === 'string' &&
            ((item as AiChatMessage).role === 'user' ||
              (item as AiChatMessage).role === 'assistant') &&
            typeof (item as AiChatMessage).content === 'string',
        )
        .slice(-MAX_STORED_MESSAGES);
    } catch {
      return [];
    }
  }

  private persistMessages(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.messages()));
    } catch {
      // Ignore storage errors
    }
  }
}
