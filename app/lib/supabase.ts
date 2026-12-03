import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type ProjectRow = {
  id: string;
  owner_id: string;
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  outcome: string;
  next_steps: string;
  image_url: string | null;
  repo_url: string;
  live_url: string;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ProjectValues = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  outcome: string;
  next_steps: string;
  image_url: string | null;
  repo_url: string;
  live_url: string;
  sort_order: number;
  is_published: boolean;
};

type ProjectInsert = ProjectValues & { owner_id?: string };
type ProjectUpdate = Partial<ProjectValues> & { owner_id?: string };

export type ContactMessageRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

type ContactMessageInsert = {
  name: string;
  email: string;
  message: string;
};

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: ProjectRow;
        Insert: ProjectInsert;
        Update: ProjectUpdate;
        Relationships: [];
      };
      contact_messages: {
        Row: ContactMessageRow;
        Insert: ContactMessageInsert;
        Update: Partial<ContactMessageInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export const portfolioOwnerId = "44f5dbd8-4dfe-436b-8f71-03d06dd50162";

export function createSupabaseBrowserClient(): {
  client: SupabaseClient<Database> | null;
  error: string | null;
} {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return {
      client: null,
      error:
        "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your local environment.",
    };
  }

  try {
    return { client: createClient<Database>(url, anonKey), error: null };
  } catch (error) {
    return {
      client: null,
      error:
        error instanceof Error
          ? error.message
          : "The Supabase configuration is invalid.",
    };
  }
}
