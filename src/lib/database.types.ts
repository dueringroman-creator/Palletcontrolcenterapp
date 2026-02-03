// Database types for Supabase
// These types correspond to the tables defined in supabase/schema.sql
// After setting up your Supabase project, you can regenerate these types using:
// npx supabase gen types typescript --project-id <your-project-id> > src/lib/database.types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type StopType = 'pickup' | 'delivery' | 'exchange' | 'depot';
export type EquipmentGrade = 'A' | 'B' | 'C' | 'mixed' | 'unknown';
export type DataSource = 'manual' | 'csv_import' | 'tms_sync' | 'document_scan' | 'api';
export type DocumentType = 'cmr' | 'pod' | 'invoice' | 'csv' | 'email' | 'other';
export type BalanceStatus = 'owes_us' | 'we_owe' | 'settled' | 'disputed';
export type AlertSeverity = 'urgent' | 'warning' | 'info';
export type ExchangeStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string;
          name: string;
          short_name: string | null;
          type: 'carrier' | 'customer' | 'partner' | 'internal';
          contact_email: string | null;
          contact_phone: string | null;
          address: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          short_name?: string | null;
          type: 'carrier' | 'customer' | 'partner' | 'internal';
          contact_email?: string | null;
          contact_phone?: string | null;
          address?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          short_name?: string | null;
          type?: 'carrier' | 'customer' | 'partner' | 'internal';
          contact_email?: string | null;
          contact_phone?: string | null;
          address?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      equipment_types: {
        Row: {
          id: string;
          name: string;
          short_name: string;
          is_pooled: boolean;
          standard_value: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          short_name: string;
          is_pooled?: boolean;
          standard_value?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          short_name?: string;
          is_pooled?: boolean;
          standard_value?: number | null;
          created_at?: string;
        };
      };
      trips: {
        Row: {
          id: string;
          reference_number: string | null;
          carrier_id: string | null;
          vehicle_id: string | null;
          driver_name: string | null;
          status: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
          scheduled_date: string | null;
          created_at: string;
          updated_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          reference_number?: string | null;
          carrier_id?: string | null;
          vehicle_id?: string | null;
          driver_name?: string | null;
          status?: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
          scheduled_date?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          reference_number?: string | null;
          carrier_id?: string | null;
          vehicle_id?: string | null;
          driver_name?: string | null;
          status?: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
          scheduled_date?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
      };
      stops: {
        Row: {
          id: string;
          trip_id: string;
          sequence: number;
          location_name: string;
          location_address: string | null;
          stop_type: StopType;
          time_window_from: string | null;
          time_window_to: string | null;
          actual_arrival: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          trip_id: string;
          sequence: number;
          location_name: string;
          location_address?: string | null;
          stop_type: StopType;
          time_window_from?: string | null;
          time_window_to?: string | null;
          actual_arrival?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          trip_id?: string;
          sequence?: number;
          location_name?: string;
          location_address?: string | null;
          stop_type?: StopType;
          time_window_from?: string | null;
          time_window_to?: string | null;
          actual_arrival?: string | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      equipment_movements: {
        Row: {
          id: string;
          stop_id: string;
          equipment_type_id: string;
          deliver: number;
          deliver_grade: EquipmentGrade | null;
          pick_up: number;
          pick_up_grade: EquipmentGrade | null;
          exchange: number | null;
          exchange_grade: EquipmentGrade | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          stop_id: string;
          equipment_type_id: string;
          deliver?: number;
          deliver_grade?: EquipmentGrade | null;
          pick_up?: number;
          pick_up_grade?: EquipmentGrade | null;
          exchange?: number | null;
          exchange_grade?: EquipmentGrade | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          stop_id?: string;
          equipment_type_id?: string;
          deliver?: number;
          deliver_grade?: EquipmentGrade | null;
          pick_up?: number;
          pick_up_grade?: EquipmentGrade | null;
          exchange?: number | null;
          exchange_grade?: EquipmentGrade | null;
          created_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          trip_id: string;
          carrier_name: string;
          vehicle_id: string | null;
          driver_name: string | null;
          initial_truck_state: Json;
          initial_truck_grades: Json | null;
          data_source: DataSource;
          import_metadata: Json | null;
          version: number;
          created_at: string;
          updated_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          trip_id: string;
          carrier_name: string;
          vehicle_id?: string | null;
          driver_name?: string | null;
          initial_truck_state?: Json;
          initial_truck_grades?: Json | null;
          data_source?: DataSource;
          import_metadata?: Json | null;
          version?: number;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          trip_id?: string;
          carrier_name?: string;
          vehicle_id?: string | null;
          driver_name?: string | null;
          initial_truck_state?: Json;
          initial_truck_grades?: Json | null;
          data_source?: DataSource;
          import_metadata?: Json | null;
          version?: number;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
        };
      };
      source_documents: {
        Row: {
          id: string;
          booking_id: string | null;
          type: DocumentType;
          filename: string;
          url: string | null;
          uploaded_at: string;
          uploaded_by: string | null;
        };
        Insert: {
          id?: string;
          booking_id?: string | null;
          type: DocumentType;
          filename: string;
          url?: string | null;
          uploaded_at?: string;
          uploaded_by?: string | null;
        };
        Update: {
          id?: string;
          booking_id?: string | null;
          type?: DocumentType;
          filename?: string;
          url?: string | null;
          uploaded_at?: string;
          uploaded_by?: string | null;
        };
      };
      balances: {
        Row: {
          id: string;
          company_id: string;
          equipment_type_id: string;
          quantity: number;
          monetary_value: number | null;
          status: BalanceStatus;
          last_movement_date: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          equipment_type_id: string;
          quantity?: number;
          monetary_value?: number | null;
          status?: BalanceStatus;
          last_movement_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          equipment_type_id?: string;
          quantity?: number;
          monetary_value?: number | null;
          status?: BalanceStatus;
          last_movement_date?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      exchanges: {
        Row: {
          id: string;
          origin_company_id: string | null;
          destination_company_id: string | null;
          equipment_type_id: string;
          quantity: number;
          status: ExchangeStatus;
          initiated_at: string;
          completed_at: string | null;
          notes: string | null;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          origin_company_id?: string | null;
          destination_company_id?: string | null;
          equipment_type_id: string;
          quantity?: number;
          status?: ExchangeStatus;
          initiated_at?: string;
          completed_at?: string | null;
          notes?: string | null;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          origin_company_id?: string | null;
          destination_company_id?: string | null;
          equipment_type_id?: string;
          quantity?: number;
          status?: ExchangeStatus;
          initiated_at?: string;
          completed_at?: string | null;
          notes?: string | null;
          created_by?: string | null;
        };
      };
      alerts: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          severity: AlertSeverity;
          category: string | null;
          related_entity_type: string | null;
          related_entity_id: string | null;
          is_read: boolean;
          is_resolved: boolean;
          created_at: string;
          resolved_at: string | null;
          resolved_by: string | null;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          severity?: AlertSeverity;
          category?: string | null;
          related_entity_type?: string | null;
          related_entity_id?: string | null;
          is_read?: boolean;
          is_resolved?: boolean;
          created_at?: string;
          resolved_at?: string | null;
          resolved_by?: string | null;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          severity?: AlertSeverity;
          category?: string | null;
          related_entity_type?: string | null;
          related_entity_id?: string | null;
          is_read?: boolean;
          is_resolved?: boolean;
          created_at?: string;
          resolved_at?: string | null;
          resolved_by?: string | null;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          role: 'admin' | 'logistics' | 'finance' | 'analyst' | 'viewer';
          company_id: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          role?: 'admin' | 'logistics' | 'finance' | 'analyst' | 'viewer';
          company_id?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          role?: 'admin' | 'logistics' | 'finance' | 'analyst' | 'viewer';
          company_id?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      stop_type: StopType;
      equipment_grade: EquipmentGrade;
      data_source: DataSource;
      document_type: DocumentType;
      balance_status: BalanceStatus;
      alert_severity: AlertSeverity;
      exchange_status: ExchangeStatus;
    };
  };
}

// Helper types for easier access
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
export type InsertTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];
export type UpdateTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
