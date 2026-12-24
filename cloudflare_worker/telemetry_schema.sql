-- Politik Ikilem Laboratuvari v5.1 — Zero-PII Aggregate Telemetry Schema (Cloudflare D1)
-- Stores ONLY aggregated counters. No IP addresses, no cookies, no user IDs, no individual session rows.

CREATE TABLE IF NOT EXISTS slice_totals (
  slice_key TEXT PRIMARY KEY, -- e.g. 'ALL', 'country:TR', 'gender:F', 'culture:MUSLIM', 'combo:US_F', 'combo:TR_M_MUSLIM'
  sessions_count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS case_choice_counts (
  slice_key TEXT NOT NULL,
  case_id TEXT NOT NULL,
  root_choice TEXT NOT NULL, -- 'A', 'B', 'C', 'D'
  resilience INTEGER NOT NULL, -- 1 (hold), 0 (mid), -1 (retreat)
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (slice_key, case_id, root_choice, resilience)
);

CREATE INDEX IF NOT EXISTS idx_ccc_slice ON case_choice_counts (slice_key, case_id);
