/**
 * Typed Supabase schema. Mirrors supabase/migrations/0001_init.sql.
 * Passed as the generic to createClient<Database>() for end-to-end types.
 */

export type UserRole = "admin" | "core_team" | "mentor" | "judge" | "participant";
export type RegStatus = "pending" | "approved" | "rejected";
export type TeamType = "solo" | "team";

type Timestamps = { created_at: string };

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          college: string | null;
          department: string | null;
          academic_year: string | null;
          role: UserRole;
          bc_balance: number;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          phone?: string | null;
          college?: string | null;
          department?: string | null;
          academic_year?: string | null;
          role?: UserRole;
          bc_balance?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
        Relationships: [];
      };
      teams: {
        Row: {
          id: string;
          team_code: string;
          team_name: string;
          team_type: TeamType;
          college: string;
          department: string | null;
          academic_year: string | null;
          track: string;
          leader_id: string;
          status: RegStatus;
          bc_balance: number;
          reviewed_by: string | null;
          reviewed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          team_code: string;
          team_name: string;
          team_type?: TeamType;
          college: string;
          department?: string | null;
          academic_year?: string | null;
          track: string;
          leader_id: string;
          status?: RegStatus;
          bc_balance?: number;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["teams"]["Insert"]>;
        Relationships: [];
      };
      team_members: {
        Row: {
          id: string;
          team_id: string;
          user_id: string | null;
          full_name: string;
          email: string;
          phone: string | null;
          is_leader: boolean;
          member_order: number;
          joined_at: string;
        };
        Insert: {
          id?: string;
          team_id: string;
          user_id?: string | null;
          full_name: string;
          email: string;
          phone?: string | null;
          is_leader?: boolean;
          member_order?: number;
          joined_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["team_members"]["Insert"]>;
        Relationships: [];
      };
      solo_participants: {
        Row: {
          id: string;
          user_id: string;
          full_name: string;
          email: string;
          phone: string | null;
          college: string | null;
          department: string | null;
          academic_year: string | null;
          preferred_track: string;
          matched: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name: string;
          email: string;
          phone?: string | null;
          college?: string | null;
          department?: string | null;
          academic_year?: string | null;
          preferred_track?: string;
          matched?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["solo_participants"]["Insert"]>;
        Relationships: [];
      };
      bc_transactions: {
        Row: {
          id: string;
          user_id: string | null;
          team_id: string | null;
          reason: string;
          amount: number;
          note: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          team_id?: string | null;
          reason: string;
          amount: number;
          note?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["bc_transactions"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      reg_status: RegStatus;
      team_type: TeamType;
    };
    CompositeTypes: Record<string, never>;
  };
}

// ── Convenience row aliases ───────────────────────────────────
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Team = Database["public"]["Tables"]["teams"]["Row"];
export type TeamMember = Database["public"]["Tables"]["team_members"]["Row"];
export type SoloParticipant = Database["public"]["Tables"]["solo_participants"]["Row"];
export type BcTransaction = Database["public"]["Tables"]["bc_transactions"]["Row"];

export type _Ts = Timestamps;
