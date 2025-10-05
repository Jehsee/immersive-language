"use client";

import { createClient } from "@supabase/supabase-js";

import { publicEnv } from "@/lib/env";

const { supabaseUrl, supabaseAnonKey } = publicEnv;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase client is unavailable because NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not set."
  );
}

export const supabaseBrowserClient =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          storageKey: "immersive-learning-tool-auth",
        },
      })
    : undefined;
