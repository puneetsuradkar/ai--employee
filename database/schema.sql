-- =============================================================
-- NeetAI Platform — Supabase Database Schema
-- Run this in the Supabase SQL editor
-- =============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================
-- CLIENTS — businesses that subscribe to NeetAI
-- =============================================================
CREATE TABLE clients (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name    TEXT NOT NULL,
  industry         TEXT NOT NULL,  -- 'real_estate', 'clinic', 'edtech', 'ecommerce', 'other'
  owner_name       TEXT,
  owner_email      TEXT UNIQUE,
  owner_phone      TEXT,
  whatsapp_number  TEXT,           -- the business WhatsApp number (with country code)
  website_url      TEXT,
  calendly_link    TEXT,           -- for appointment bookings
  plan             TEXT DEFAULT 'starter',  -- 'starter', 'growth', 'pro'
  status           TEXT DEFAULT 'active',   -- 'active', 'paused', 'churned'
  interakt_api_key TEXT,           -- encrypted in production
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- AI EMPLOYEES — one or more bots per client
-- =============================================================
CREATE TABLE ai_employees (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id     UUID REFERENCES clients(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,          -- e.g. 'Arya', 'Priya'
  role          TEXT NOT NULL,          -- 'sales', 'appointment', 'support', 'followup'
  channel       TEXT DEFAULT 'whatsapp', -- 'whatsapp', 'web', 'email'
  system_prompt TEXT NOT NULL,          -- the full 4-layer prompt
  is_active     BOOLEAN DEFAULT true,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- CONVERSATIONS — one per contact per client
-- =============================================================
CREATE TABLE conversations (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id        UUID REFERENCES clients(id) ON DELETE CASCADE,
  ai_employee_id   UUID REFERENCES ai_employees(id),
  contact_number   TEXT NOT NULL,       -- WhatsApp number of the lead
  contact_name     TEXT,
  channel          TEXT DEFAULT 'whatsapp',
  status           TEXT DEFAULT 'active',
  -- active, qualified, booked, converted, dead, unsubscribed
  last_message_at  TIMESTAMPTZ DEFAULT NOW(),
  followup_count   INT DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast lookups
CREATE INDEX idx_conv_client ON conversations(client_id);
CREATE INDEX idx_conv_contact ON conversations(contact_number, client_id);
CREATE INDEX idx_conv_status ON conversations(status);

-- =============================================================
-- MESSAGES — full conversation history
-- =============================================================
CREATE TABLE messages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  role            TEXT NOT NULL,   -- 'user' or 'assistant'
  content         TEXT NOT NULL,
  tokens_used     INT,             -- track OpenAI usage
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_msg_conv ON messages(conversation_id, created_at DESC);

-- =============================================================
-- LEADS — qualified contacts extracted from conversations
-- =============================================================
CREATE TABLE leads (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id     UUID REFERENCES conversations(id),
  client_id           UUID REFERENCES clients(id) ON DELETE CASCADE,
  name                TEXT,
  phone               TEXT,
  email               TEXT,
  -- BANT fields
  budget              TEXT,
  authority           TEXT,    -- 'owner', 'influencer', 'unknown'
  need                TEXT,
  timeline            TEXT,
  -- Qualification
  qualification_score INT DEFAULT 0,  -- 0-5
  qualification_data  JSONB,          -- raw signals captured
  status              TEXT DEFAULT 'new',
  -- new, contacted, demo_scheduled, proposal_sent, booked, converted, lost
  notes               TEXT,
  -- Appointment
  appointment_date    TIMESTAMPTZ,
  appointment_link    TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_leads_client ON leads(client_id);
CREATE INDEX idx_leads_status ON leads(status);

-- =============================================================
-- FOLLOWUPS — scheduled follow-up messages
-- =============================================================
CREATE TABLE followups (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  client_id       UUID REFERENCES clients(id) ON DELETE CASCADE,
  day_number      INT NOT NULL,           -- 1, 3, or 7
  message         TEXT NOT NULL,
  scheduled_at    TIMESTAMPTZ NOT NULL,
  sent_at         TIMESTAMPTZ,
  status          TEXT DEFAULT 'pending', -- pending, sent, failed
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_followups_scheduled ON followups(scheduled_at, status);

-- =============================================================
-- USAGE TRACKING — for billing and limits
-- =============================================================
CREATE TABLE usage_log (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id       UUID REFERENCES clients(id) ON DELETE CASCADE,
  month           TEXT NOT NULL,   -- e.g. '2025-01'
  conversations   INT DEFAULT 0,
  messages_sent   INT DEFAULT 0,
  tokens_used     INT DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(client_id, month)
);

-- =============================================================
-- HELPER FUNCTION — update updated_at automatically
-- =============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_clients_updated_at
  BEFORE UPDATE ON clients
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================
-- ROW LEVEL SECURITY (enable in production)
-- =============================================================
-- ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- =============================================================
-- SAMPLE DATA — insert your first client
-- =============================================================
INSERT INTO clients (business_name, industry, owner_name, owner_email, whatsapp_number, plan, calendly_link)
VALUES ('Skyline Homes', 'real_estate', 'Demo Owner', 'demo@skylinehomes.in', '+919999999999', 'growth', 'https://cal.com/demo');

-- Get the client ID and insert a demo AI Employee
INSERT INTO ai_employees (client_id, name, role, channel, system_prompt)
SELECT
  id,
  'Arya',
  'sales',
  'whatsapp',
  'You are Arya, a professional property consultant at Skyline Homes in Pune.
Your job: Welcome leads, understand their requirements, qualify them (budget, location, timeline, type), and book site visits.
Properties: Skyline Vista (Wakad, 2BHK ₹72L ready-to-move), Skyline Heights (Baner, 2BHK ₹85L, 3BHK ₹1.2Cr, Dec 2025).
Rules: Respond in customer language (Hindi/English), ask one question at a time, keep replies under 100 words, always end with a question or CTA.
Booking link: https://cal.com/demo'
FROM clients WHERE business_name = 'Skyline Homes' LIMIT 1;
