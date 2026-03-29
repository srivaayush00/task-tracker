-- ============================================================
-- Task Tracker — PostgreSQL Schema
-- Run this once to set up the database from scratch.
--
-- Usage:
--   psql -U postgres -c "CREATE DATABASE task_tracker;"
--   psql -U postgres -d task_tracker -f database/schema.sql
-- ============================================================

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(255) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  status      VARCHAR(20) NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'completed')),
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for fast lookup of a user's tasks (used in every query)
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);

-- Composite index useful if you later filter by status
CREATE INDEX IF NOT EXISTS idx_tasks_user_status ON tasks(user_id, status);
