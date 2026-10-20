/*
# Notifications, Support, and Event Registrations

## What this migration does
Creates 4 tables: smart updates (notifications), support tickets, ticket messages, and event registrations (for medical camps, community drives, community events).

## New tables

### smart_updates
- id, type (10-enum: blood-request, scholarship, exam, community-event, volunteer, government, health, job, deadline, announcement), priority (3-enum: low, important, urgent), title, message, timestamp, location, expiry_time, action_url, action_label, roles[] (text array — which user roles see this), created_at

### user_update_states
- id, user_id (FK → profiles), update_id (FK → smart_updates), read (boolean), dismissed (boolean), created_at, UNIQUE(user_id, update_id)

### support_tickets
- id, ticket_id (text, unique — human-readable like LS-SUP-YYYYMMDD-NNNN), user_id (FK → profiles, nullable), subject, category (12-enum), status (5-enum: Open, In Progress, Waiting for User, Resolved, Closed), priority (4-enum: Low, Normal, High, Urgent), name, mobile_number, email, description, related_page, created_at, updated_at

### ticket_messages
- id, ticket_id (FK → support_tickets, CASCADE), author (user/support), author_name, text, created_at

### event_registrations
- id, user_id (FK → profiles), event_type (medical-camp/community-drive/community-event), event_id (uuid), registered_at, UNIQUE(user_id, event_type, event_id)

## Security
- smart_updates: public read, authenticated write.
- user_update_states: owner-scoped CRUD.
- support_tickets: owner-scoped (user sees their own tickets), authenticated insert.
- ticket_messages: owner-scoped (user sees messages on their own tickets), authenticated insert.
- event_registrations: owner-scoped CRUD.
*/

-- ============================================================
-- smart_updates
-- ============================================================
CREATE TABLE IF NOT EXISTS smart_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL DEFAULT 'announcement' CHECK (type IN ('blood-request', 'scholarship', 'exam', 'community-event', 'volunteer', 'government', 'health', 'job', 'deadline', 'announcement')),
  priority text NOT NULL DEFAULT 'low' CHECK (priority IN ('low', 'important', 'urgent')),
  title text NOT NULL,
  message text NOT NULL DEFAULT '',
  timestamp text NOT NULL DEFAULT '',
  location text,
  expiry_time text,
  action_url text,
  action_label text,
  roles text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE smart_updates ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_read_smart_updates" ON smart_updates;
CREATE POLICY "anon_read_smart_updates" ON smart_updates FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "auth_insert_smart_updates" ON smart_updates;
CREATE POLICY "auth_insert_smart_updates" ON smart_updates FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "auth_update_smart_updates" ON smart_updates;
CREATE POLICY "auth_update_smart_updates" ON smart_updates FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "auth_delete_smart_updates" ON smart_updates;
CREATE POLICY "auth_delete_smart_updates" ON smart_updates FOR DELETE TO authenticated USING (true);

-- ============================================================
-- user_update_states
-- ============================================================
CREATE TABLE IF NOT EXISTS user_update_states (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  update_id uuid NOT NULL REFERENCES smart_updates(id) ON DELETE CASCADE,
  read boolean NOT NULL DEFAULT false,
  dismissed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, update_id)
);

ALTER TABLE user_update_states ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_update_states" ON user_update_states;
CREATE POLICY "select_own_update_states" ON user_update_states FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_update_states" ON user_update_states;
CREATE POLICY "insert_own_update_states" ON user_update_states FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_update_states" ON user_update_states;
CREATE POLICY "update_own_update_states" ON user_update_states FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_update_states" ON user_update_states;
CREATE POLICY "delete_own_update_states" ON user_update_states FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- support_tickets
-- ============================================================
CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id text UNIQUE NOT NULL,
  user_id uuid DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE SET NULL,
  subject text NOT NULL,
  category text NOT NULL DEFAULT 'general' CHECK (category IN ('general', 'account', 'feed', 'education', 'volunteer', 'blood-donation', 'community', 'technical', 'payment', 'verification', 'feedback', 'other')),
  status text NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'In Progress', 'Waiting for User', 'Resolved', 'Closed')),
  priority text NOT NULL DEFAULT 'Normal' CHECK (priority IN ('Low', 'Normal', 'High', 'Urgent')),
  name text NOT NULL DEFAULT '',
  mobile_number text,
  email text,
  description text NOT NULL DEFAULT '',
  related_page text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_support_tickets" ON support_tickets;
CREATE POLICY "select_own_support_tickets" ON support_tickets FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_support_tickets" ON support_tickets;
CREATE POLICY "insert_own_support_tickets" ON support_tickets FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_support_tickets" ON support_tickets;
CREATE POLICY "update_own_support_tickets" ON support_tickets FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- ticket_messages
-- ============================================================
CREATE TABLE IF NOT EXISTS ticket_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
  author text NOT NULL DEFAULT 'user' CHECK (author IN ('user', 'support')),
  author_name text NOT NULL DEFAULT '',
  text text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE ticket_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_ticket_messages" ON ticket_messages;
CREATE POLICY "select_own_ticket_messages" ON ticket_messages FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM support_tickets WHERE support_tickets.id = ticket_messages.ticket_id AND support_tickets.user_id = auth.uid())
  );
DROP POLICY IF EXISTS "insert_own_ticket_messages" ON ticket_messages;
CREATE POLICY "insert_own_ticket_messages" ON ticket_messages FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM support_tickets WHERE support_tickets.id = ticket_messages.ticket_id AND support_tickets.user_id = auth.uid())
  );

-- ============================================================
-- event_registrations
-- ============================================================
CREATE TABLE IF NOT EXISTS event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES profiles(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN ('medical-camp', 'community-drive', 'community-event')),
  event_id uuid NOT NULL,
  registered_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, event_type, event_id)
);

ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_event_registrations" ON event_registrations;
CREATE POLICY "select_own_event_registrations" ON event_registrations FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_event_registrations" ON event_registrations;
CREATE POLICY "insert_own_event_registrations" ON event_registrations FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_event_registrations" ON event_registrations;
CREATE POLICY "delete_own_event_registrations" ON event_registrations FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- Update triggers
-- ============================================================
DROP TRIGGER IF EXISTS support_tickets_updated_at ON support_tickets;
CREATE TRIGGER support_tickets_updated_at BEFORE UPDATE ON support_tickets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
