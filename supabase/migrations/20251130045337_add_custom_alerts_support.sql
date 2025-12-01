/*
  # Add Custom Alerts Support

  1. Changes to `alerts` table
    - Add `user_id` column to track alert ownership (nullable for system alerts)
    - Add `is_custom` boolean to distinguish custom user alerts from system alerts
    - Add index on user_id for faster queries

  2. Security
    - Update RLS policies to allow users to create and manage their own custom alerts
    - Users can view system alerts (user_id IS NULL) and their own custom alerts
    - Users can insert/update/delete only their own custom alerts
    - System alerts (user_id IS NULL) can only be managed by admins

  3. Notes
    - Existing system alerts will have user_id = NULL and is_custom = false
    - Custom user alerts will have user_id set and is_custom = true
    - This maintains backward compatibility with existing alert system
*/

-- Add user_id column to alerts table for custom alerts
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'alerts' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE alerts ADD COLUMN user_id uuid REFERENCES profiles(id) ON DELETE CASCADE;
  END IF;
END $$;

-- Add is_custom column to distinguish custom alerts
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'alerts' AND column_name = 'is_custom'
  ) THEN
    ALTER TABLE alerts ADD COLUMN is_custom boolean DEFAULT false;
  END IF;
END $$;

-- Add index for custom alerts queries
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);

-- Update RLS policies for alerts table

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view active alerts" ON alerts;
DROP POLICY IF EXISTS "Users can insert custom alerts" ON alerts;
DROP POLICY IF EXISTS "Users can update own custom alerts" ON alerts;
DROP POLICY IF EXISTS "Users can delete own custom alerts" ON alerts;

-- Policy: Users can view system alerts and their own custom alerts
CREATE POLICY "Users can view active alerts"
  ON alerts FOR SELECT
  TO authenticated
  USING (
    is_active = true AND (
      user_id IS NULL OR -- System alerts
      user_id = auth.uid() -- Own custom alerts
    )
  );

-- Policy: Users can insert their own custom alerts
CREATE POLICY "Users can insert custom alerts"
  ON alerts FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = auth.uid() AND
    is_custom = true
  );

-- Policy: Users can update their own custom alerts only
CREATE POLICY "Users can update own custom alerts"
  ON alerts FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid() AND is_custom = true)
  WITH CHECK (user_id = auth.uid() AND is_custom = true);

-- Policy: Users can delete their own custom alerts only
CREATE POLICY "Users can delete own custom alerts"
  ON alerts FOR DELETE
  TO authenticated
  USING (user_id = auth.uid() AND is_custom = true);