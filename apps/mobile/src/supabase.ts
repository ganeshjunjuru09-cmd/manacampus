import * as SecureStore from 'expo-secure-store';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dshrzotiodyqifnwbqfq.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRzaHJ6b3Rpb2R5cWlmbndicWZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzMzE0MDksImV4cCI6MjEwNzkwNzQwOX0.GCXOdSrUaQ2cAIUAm6wDDL8U7zue3rZQV3zvlxA8eL8';

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;
  client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      storage: {
        getItem: async (key: string) => {
          try {
            return await SecureStore.getItemAsync(key);
          } catch {
            return null;
          }
        },
        setItem: async (key: string, value: string) => {
          try {
            await SecureStore.setItemAsync(key, value);
          } catch {
            // ignore
          }
        },
        removeItem: async (key: string) => {
          try {
            await SecureStore.deleteItemAsync(key);
          } catch {
            // ignore
          }
        },
      } as any,
      autoRefreshToken: true,
    },
  });
  return client;
}

export { SecureStore };
