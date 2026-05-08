import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          phone: string | null;
          location: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          full_name?: string;
          phone?: string;
          location?: string;
          avatar_url?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          phone?: string;
          location?: string;
          avatar_url?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      sermons: {
        Row: {
          id: string;
          title: string;
          pastor_name: string | null;
          description: string | null;
          youtube_video_id: string | null;
          thumbnail_url: string | null;
          date_preached: string | null;
          duration_minutes: number | null;
          views: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          pastor_name?: string;
          description?: string;
          youtube_video_id?: string;
          thumbnail_url?: string;
          date_preached?: string;
          duration_minutes?: number;
          views?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          pastor_name?: string;
          description?: string;
          youtube_video_id?: string;
          thumbnail_url?: string;
          date_preached?: string;
          duration_minutes?: number;
          views?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          event_date: string;
          location: string | null;
          image_url: string | null;
          is_featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string;
          event_date: string;
          location?: string;
          image_url?: string;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          event_date?: string;
          location?: string;
          image_url?: string;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      donations: {
        Row: {
          id: string;
          user_id: string | null;
          amount: number;
          donation_type: string | null;
          payment_method: string | null;
          transaction_id: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          amount: number;
          donation_type?: string;
          payment_method?: string;
          transaction_id?: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          amount?: number;
          donation_type?: string;
          payment_method?: string;
          transaction_id?: string;
          status?: string;
          created_at?: string;
        };
      };
      testimonies: {
        Row: {
          id: string;
          user_id: string | null;
          title: string;
          content: string;
          is_approved: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          title: string;
          content: string;
          is_approved?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          content?: string;
          is_approved?: boolean;
          created_at?: string;
        };
      };
      daily_bread: {
        Row: {
          id: string;
          title: string;
          scripture: string | null;
          reference: string | null;
          content: string | null;
          pastor_name: string | null;
          date_published: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          scripture?: string;
          reference?: string;
          content?: string;
          pastor_name?: string;
          date_published?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          scripture?: string;
          reference?: string;
          content?: string;
          pastor_name?: string;
          date_published?: string;
          created_at?: string;
        };
      };
      project_outreach: {
        Row: {
          id: string;
          project_name: string;
          target_goal: number | null;
          current_progress: number;
          description: string | null;
          start_date: string | null;
          end_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_name: string;
          target_goal?: number;
          current_progress?: number;
          description?: string;
          start_date?: string;
          end_date?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_name?: string;
          target_goal?: number;
          current_progress?: number;
          description?: string;
          start_date?: string;
          end_date?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};
