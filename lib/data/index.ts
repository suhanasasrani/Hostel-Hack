import type { DataStore } from './types';
import { supabaseStore } from './supabase-store';
import { sqliteStore } from './sqlite-store';

export type BackendMode = 'supabase' | 'sqlite';

export function getBackendMode(): BackendMode {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/rest\/v1\/?$/, '');
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && serviceKey) return 'supabase';
  return 'sqlite';
}

let store: DataStore | null = null;

export function getDataStore(): DataStore {
  if (store) return store;
  store = getBackendMode() === 'supabase' ? supabaseStore : sqliteStore();
  return store;
}

export function getBackendLabel(): string {
  return getBackendMode() === 'supabase'
    ? 'Supabase (cloud — deploy ready)'
    : 'SQLite (local only)';
}
