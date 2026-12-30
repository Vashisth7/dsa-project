export type SkillTrack =
  | 'DSA'
  | 'SQL'
  | 'Aptitude'
  | 'CS Core'
  | 'C++'
  | 'Java'
  | 'Python'
  | 'System Design';

export const AVAILABLE_TRACKS: readonly SkillTrack[] = [
  'DSA',
  'SQL',
  'Aptitude',
  'CS Core',
  'C++',
  'Java',
  'Python',
  'System Design',
] as const;

export const AVATAR_GRADIENTS: readonly string[] = [
  'linear-gradient(135deg, #6366f1, #8b5cf6)',
  'linear-gradient(135deg, #0ea5e9, #2563eb)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #f59e0b, #ea580c)',
  'linear-gradient(135deg, #ec4899, #8b5cf6)',
  'linear-gradient(135deg, #14b8a6, #0284c7)',
  'linear-gradient(135deg, #f43f5e, #e11d48)',
  'linear-gradient(135deg, #64748b, #334155)',
] as const;

export interface UserProgressStats {
  completedCount: number;
  totalStudyItems: number;
  savedCount: number;
  playlistPercent: number;
}

export interface UserProfile {
  userId: number;
  email?: string;
  displayName: string;
  avatarUrl?: string | null;
  avatarColor: string;
  bio: string;
  skills: SkillTrack[];
  authProvider: string;
  joinedAt: string;
  lastSeenAt: string;
  isOnline: boolean;
  progress: UserProgressStats;
}

export interface PresenceStatsResponse {
  totalUsers: number;
  onlineCount: number;
  serverTime: string;
}

export interface OnlineUsersResponse {
  totalUsers: number;
  onlineCount: number;
  users: UserProfile[];
  serverTime: string;
}

export interface ChatRequest {
  id: number;
  fromUserId: number;
  toUserId: number;
  message: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
  respondedAt?: string | null;
  fromUser?: UserProfile | null;
  toUser?: UserProfile | null;
}

export interface ChatMessage {
  id: number;
  conversationId: number;
  senderId: number;
  text: string;
  createdAt: string;
  readAt?: string | null;
}

export interface Conversation {
  id: number;
  participantIds: number[];
  peer: UserProfile;
  lastMessage: ChatMessage | null;
  unreadCount: number;
  isBlockedByMe: boolean;
  isBlockedByPeer: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ReportReason =
  | 'Spam'
  | 'Harassment'
  | 'Inappropriate content'
  | 'Impersonation'
  | 'Other';

export const REPORT_REASONS: readonly ReportReason[] = [
  'Spam',
  'Harassment',
  'Inappropriate content',
  'Impersonation',
  'Other',
] as const;

export function getInitials(name: string): string {
  const parts = (name || 'U').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 45) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function formatMessageTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function formatMessageDay(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
