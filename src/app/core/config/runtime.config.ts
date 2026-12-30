export interface RuntimeConfig {
  apiBaseUrl: string;
  hubUrl: string;
  oauthEnabled?: boolean;
}

declare global {
  interface Window {
    __PLACEMENTPREP_CONFIG__?: Partial<RuntimeConfig>;
  }
}

const DEFAULT_API_BASE = 'http://localhost:5100/api';
const DEFAULT_HUB_URL = 'http://localhost:5100/hubs/community';

export function getRuntimeConfig(): RuntimeConfig {
  const override = typeof window !== 'undefined' ? window.__PLACEMENTPREP_CONFIG__ : undefined;
  return {
    apiBaseUrl: (override?.apiBaseUrl || DEFAULT_API_BASE).replace(/\/+$/, ''),
    hubUrl: (override?.hubUrl || DEFAULT_HUB_URL).replace(/\/+$/, ''),
    oauthEnabled: Boolean(override?.oauthEnabled),
  };
}

const LEGACY_SIMULATION_KEYS = [
  'placementprep_profiles_v1',
  'placementprep_presence_sessions_v1',
  'placementprep_chat_requests_v1',
  'placementprep_conversations_v1',
  'placementprep_messages_v1',
  'placementprep_blocked_v1',
  'placementprep_reports_v1',
  'placementprep_chat_seeded_users_v1',
  'placementprep_local_accounts_v1',
] as const;

const MIGRATION_FLAG_KEY = 'placementprep_community_migrated_v2';

/**
 * One-time cleanup so stale simulated/seeded peers from the old localStorage layer
 * never linger in the UI after upgrading to the real backend.
 */
export function cleanupLegacySimulationStorage(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (localStorage.getItem(MIGRATION_FLAG_KEY) === '1') return;
    for (const key of LEGACY_SIMULATION_KEYS) {
      localStorage.removeItem(key);
    }
    localStorage.setItem(MIGRATION_FLAG_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}
