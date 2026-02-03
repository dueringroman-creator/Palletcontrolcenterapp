-- Pallet Control Center Database Schema
-- Run this in your Supabase SQL Editor to create the database structure

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE stop_type AS ENUM ('pickup', 'delivery', 'exchange', 'depot');
CREATE TYPE equipment_grade AS ENUM ('A', 'B', 'C', 'mixed', 'unknown');
CREATE TYPE data_source AS ENUM ('manual', 'csv_import', 'tms_sync', 'document_scan', 'api');
CREATE TYPE document_type AS ENUM ('cmr', 'pod', 'invoice', 'csv', 'email', 'other');
CREATE TYPE company_type AS ENUM ('carrier', 'customer', 'partner', 'internal');
CREATE TYPE trip_status AS ENUM ('draft', 'scheduled', 'in_progress', 'completed', 'cancelled');
CREATE TYPE balance_status AS ENUM ('owes_us', 'we_owe', 'settled', 'disputed');
CREATE TYPE alert_severity AS ENUM ('urgent', 'warning', 'info');
CREATE TYPE exchange_status AS ENUM ('pending', 'in_progress', 'completed', 'cancelled');
CREATE TYPE user_role AS ENUM ('admin', 'logistics', 'finance', 'analyst', 'viewer');

-- ============================================
-- TABLES
-- ============================================

-- Companies (carriers, customers, partners)
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    short_name TEXT,
    type company_type NOT NULL,
    contact_email TEXT,
    contact_phone TEXT,
    address TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Equipment types (EUR pallets, cages, etc.)
CREATE TABLE equipment_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    short_name TEXT NOT NULL,
    is_pooled BOOLEAN DEFAULT TRUE,
    standard_value DECIMAL(10, 2),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Users (extends Supabase auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    role user_role DEFAULT 'viewer',
    company_id UUID REFERENCES companies(id),
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trips (container for stops and bookings)
CREATE TABLE trips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reference_number TEXT,
    carrier_id UUID REFERENCES companies(id),
    vehicle_id TEXT,
    driver_name TEXT,
    status trip_status DEFAULT 'draft',
    scheduled_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_by UUID REFERENCES users(id)
);

-- Stops within a trip
CREATE TABLE stops (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    sequence INTEGER NOT NULL,
    location_name TEXT NOT NULL,
    location_address TEXT,
    stop_type stop_type NOT NULL,
    time_window_from TIMESTAMPTZ,
    time_window_to TIMESTAMPTZ,
    actual_arrival TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Equipment movements at each stop
CREATE TABLE equipment_movements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    stop_id UUID NOT NULL REFERENCES stops(id) ON DELETE CASCADE,
    equipment_type_id UUID NOT NULL REFERENCES equipment_types(id),
    deliver INTEGER DEFAULT 0,
    deliver_grade equipment_grade,
    pick_up INTEGER DEFAULT 0,
    pick_up_grade equipment_grade,
    exchange INTEGER,
    exchange_grade equipment_grade,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bookings (equipment manifest for a trip)
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
    carrier_name TEXT NOT NULL,
    vehicle_id TEXT,
    driver_name TEXT,
    initial_truck_state JSONB DEFAULT '{}',
    initial_truck_grades JSONB,
    data_source data_source DEFAULT 'manual',
    import_metadata JSONB,
    version INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_by UUID REFERENCES users(id)
);

-- Source documents (PODs, CMRs, invoices, etc.)
CREATE TABLE source_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
    type document_type NOT NULL,
    filename TEXT NOT NULL,
    url TEXT,
    uploaded_at TIMESTAMPTZ DEFAULT NOW(),
    uploaded_by UUID REFERENCES users(id)
);

-- Equipment balances per company
CREATE TABLE balances (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id),
    equipment_type_id UUID NOT NULL REFERENCES equipment_types(id),
    quantity INTEGER DEFAULT 0,
    monetary_value DECIMAL(10, 2),
    status balance_status DEFAULT 'settled',
    last_movement_date DATE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(company_id, equipment_type_id)
);

-- Equipment exchanges between companies
CREATE TABLE exchanges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    origin_company_id UUID REFERENCES companies(id),
    destination_company_id UUID REFERENCES companies(id),
    equipment_type_id UUID NOT NULL REFERENCES equipment_types(id),
    quantity INTEGER DEFAULT 0,
    status exchange_status DEFAULT 'pending',
    initiated_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    notes TEXT,
    created_by UUID REFERENCES users(id)
);

-- System alerts and notifications
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    severity alert_severity DEFAULT 'info',
    category TEXT,
    related_entity_type TEXT,
    related_entity_id UUID,
    is_read BOOLEAN DEFAULT FALSE,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ,
    resolved_by UUID REFERENCES users(id)
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_trips_carrier ON trips(carrier_id);
CREATE INDEX idx_trips_status ON trips(status);
CREATE INDEX idx_trips_scheduled_date ON trips(scheduled_date);
CREATE INDEX idx_stops_trip ON stops(trip_id);
CREATE INDEX idx_stops_sequence ON stops(trip_id, sequence);
CREATE INDEX idx_equipment_movements_stop ON equipment_movements(stop_id);
CREATE INDEX idx_bookings_trip ON bookings(trip_id);
CREATE INDEX idx_balances_company ON balances(company_id);
CREATE INDEX idx_balances_status ON balances(status);
CREATE INDEX idx_exchanges_status ON exchanges(status);
CREATE INDEX idx_alerts_severity ON alerts(severity);
CREATE INDEX idx_alerts_unread ON alerts(is_read) WHERE is_read = FALSE;

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE stops ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE source_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE exchanges ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Basic policies (allow authenticated users to read all, write own)
-- Customize these based on your security requirements

CREATE POLICY "Allow read access for authenticated users" ON companies
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON equipment_types
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can read own profile" ON users
    FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE TO authenticated USING (auth.uid() = id);

CREATE POLICY "Allow read access for authenticated users" ON trips
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON trips
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON trips
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON stops
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON stops
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON stops
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON equipment_movements
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON equipment_movements
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON equipment_movements
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON bookings
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON bookings
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON bookings
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON source_documents
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON source_documents
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow read access for authenticated users" ON balances
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON balances
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON balances
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON exchanges
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON exchanges
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON exchanges
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow read access for authenticated users" ON alerts
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow insert for authenticated users" ON alerts
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Allow update for authenticated users" ON alerts
    FOR UPDATE TO authenticated USING (true);

-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trips_updated_at BEFORE UPDATE ON trips
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_balances_updated_at BEFORE UPDATE ON balances
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SEED DATA
-- ============================================

-- Default equipment types
INSERT INTO equipment_types (name, short_name, is_pooled, standard_value) VALUES
    ('EUR Pallets', 'EUR', true, 25.00),
    ('H1 Plastic Pallets', 'H1', true, 35.00),
    ('Grid Boxes', 'GRID', false, 150.00),
    ('Cages', 'CAGE', false, 200.00);

-- Example company (optional, remove if not needed)
INSERT INTO companies (name, short_name, type) VALUES
    ('Logistikbude GmbH', 'LB', 'internal');
