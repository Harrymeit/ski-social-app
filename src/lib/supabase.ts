import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import 'react-native-url-polyfill/auto';

type ExtraConfig = {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as ExtraConfig;
const memoryStorage = new Map<string, string>();
const serverStorage = {
  getItem: async (key: string) => memoryStorage.get(key) ?? null,
  setItem: async (key: string, value: string) => {
    memoryStorage.set(key, value);
  },
  removeItem: async (key: string) => {
    memoryStorage.delete(key);
  },
};
const authStorage = Platform.OS === 'web' && typeof window === 'undefined' ? serverStorage : AsyncStorage;

export const hasSupabaseConfig = Boolean(
  extra.supabaseUrl &&
    extra.supabaseAnonKey &&
    !extra.supabaseUrl.startsWith('$') &&
    !extra.supabaseAnonKey.startsWith('$'),
);

export const supabase = createClient(
  extra.supabaseUrl ?? 'https://example.supabase.co',
  extra.supabaseAnonKey ?? 'anon-key',
  {
    auth: {
      storage: authStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
