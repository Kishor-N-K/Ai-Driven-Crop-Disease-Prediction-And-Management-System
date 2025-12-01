/*
  # AgriSure Database Schema

  ## Overview
  Complete database schema for AgriSure - AI-Driven Crop Disease Prediction & Management System
  
  ## New Tables
  
  ### 1. `profiles`
  Extended user profile information linked to auth.users
  - `id` (uuid, primary key) - References auth.users(id)
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `role` (text) - User role: 'farmer', 'agronomist', or 'admin'
  - `phone` (text, optional) - Contact number
  - `farm_name` (text, optional) - Name of the farm
  - `farm_size` (numeric, optional) - Farm size in acres
  - `location` (text, optional) - Geographic location
  - `language_preference` (text) - Preferred language: 'en', 'hi', 'te', 'kn'
  - `created_at` (timestamptz) - Profile creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `disease_detections`
  Stores crop disease scan results and analysis
  - `id` (uuid, primary key) - Unique detection ID
  - `user_id` (uuid) - References profiles(id)
  - `image_url` (text) - Stored image URL or base64 data
  - `disease_name` (text) - Detected disease name
  - `confidence_score` (numeric) - AI confidence percentage (0-100)
  - `crop_type` (text, optional) - Type of crop scanned
  - `severity` (text) - Disease severity: 'low', 'medium', 'high'
  - `location` (text, optional) - Where the scan was taken
  - `bounding_box` (jsonb, optional) - Coordinates for visual overlay
  - `created_at` (timestamptz) - Detection timestamp

  ### 3. `treatments`
  Recommended treatments for detected diseases
  - `id` (uuid, primary key) - Unique treatment ID
  - `detection_id` (uuid) - References disease_detections(id)
  - `treatment_step` (text) - Actionable remedy step
  - `step_order` (integer) - Order of treatment steps
  - `created_at` (timestamptz) - Creation timestamp

  ### 4. `sensor_readings`
  Simulated IoT sensor data for farm monitoring
  - `id` (uuid, primary key) - Unique reading ID
  - `user_id` (uuid) - References profiles(id)
  - `temperature` (numeric) - Temperature in Celsius
  - `soil_moisture` (numeric) - Soil moisture percentage (0-100)
  - `ph_level` (numeric) - Soil pH level (0-14)
  - `created_at` (timestamptz) - Reading timestamp

  ### 5. `disease_reports`
  Community-submitted disease observations
  - `id` (uuid, primary key) - Unique report ID
  - `user_id` (uuid) - References profiles(id)
  - `disease_type` (text) - Type of disease reported
  - `crop_type` (text) - Affected crop
  - `severity` (text) - Severity level: 'low', 'medium', 'high'
  - `location` (text) - Geographic location of outbreak
  - `description` (text, optional) - Additional details
  - `image_url` (text, optional) - Optional supporting image
  - `status` (text) - Report status: 'pending', 'verified', 'resolved'
  - `created_at` (timestamptz) - Report timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 6. `alerts`
  System-generated and manual alerts for users
  - `id` (uuid, primary key) - Unique alert ID
  - `title` (text) - Alert title
  - `message` (text) - Alert message content
  - `alert_type` (text) - Type: 'weather', 'pest', 'disease', 'system', 'community'
  - `severity` (text) - Severity: 'info', 'warning', 'critical'
  - `region` (text, optional) - Affected geographic region
  - `target_role` (text, optional) - Target role or 'all' for everyone
  - `is_active` (boolean) - Whether alert is currently active
  - `created_at` (timestamptz) - Alert creation timestamp
  - `expires_at` (timestamptz, optional) - Alert expiration time

  ### 7. `user_alerts`
  Junction table tracking which users have seen alerts
  - `id` (uuid, primary key) - Unique ID
  - `user_id` (uuid) - References profiles(id)
  - `alert_id` (uuid) - References alerts(id)
  - `is_read` (boolean) - Whether user has read the alert
  - `read_at` (timestamptz, optional) - When alert was read
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Users can only access their own data
  - Admins and agronomists have broader read access
  - Public alerts visible to all authenticated users
  - Community reports visible to all for knowledge sharing
*/

-- Create profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'farmer' CHECK (role IN ('farmer', 'agronomist', 'admin')),
  phone text,
  farm_name text,
  farm_size numeric,
  location text,
  language_preference text DEFAULT 'en' CHECK (language_preference IN ('en', 'hi', 'te', 'kn')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create disease_detections table
CREATE TABLE IF NOT EXISTS disease_detections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  disease_name text NOT NULL,
  confidence_score numeric NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 100),
  crop_type text,
  severity text DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high')),
  location text,
  bounding_box jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create treatments table
CREATE TABLE IF NOT EXISTS treatments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  detection_id uuid NOT NULL REFERENCES disease_detections(id) ON DELETE CASCADE,
  treatment_step text NOT NULL,
  step_order integer NOT NULL DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Create sensor_readings table
CREATE TABLE IF NOT EXISTS sensor_readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  temperature numeric NOT NULL,
  soil_moisture numeric NOT NULL CHECK (soil_moisture >= 0 AND soil_moisture <= 100),
  ph_level numeric NOT NULL CHECK (ph_level >= 0 AND ph_level <= 14),
  created_at timestamptz DEFAULT now()
);

-- Create disease_reports table
CREATE TABLE IF NOT EXISTS disease_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  disease_type text NOT NULL,
  crop_type text NOT NULL,
  severity text DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high')),
  location text NOT NULL,
  description text,
  image_url text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'resolved')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  message text NOT NULL,
  alert_type text NOT NULL CHECK (alert_type IN ('weather', 'pest', 'disease', 'system', 'community')),
  severity text DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'critical')),
  region text,
  target_role text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  expires_at timestamptz
);

-- Create user_alerts junction table
CREATE TABLE IF NOT EXISTS user_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  alert_id uuid NOT NULL REFERENCES alerts(id) ON DELETE CASCADE,
  is_read boolean DEFAULT false,
  read_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, alert_id)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_disease_detections_user_id ON disease_detections(user_id);
CREATE INDEX IF NOT EXISTS idx_disease_detections_created_at ON disease_detections(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_treatments_detection_id ON treatments(detection_id);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_user_id ON sensor_readings(user_id);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_created_at ON sensor_readings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_disease_reports_user_id ON disease_reports(user_id);
CREATE INDEX IF NOT EXISTS idx_disease_reports_location ON disease_reports(location);
CREATE INDEX IF NOT EXISTS idx_alerts_is_active ON alerts(is_active);
CREATE INDEX IF NOT EXISTS idx_user_alerts_user_id ON user_alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_alerts_alert_id ON user_alerts(alert_id);

-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE disease_detections ENABLE ROW LEVEL SECURITY;
ALTER TABLE treatments ENABLE ROW LEVEL SECURITY;
ALTER TABLE sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE disease_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_alerts ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Disease detections policies
CREATE POLICY "Users can view own detections"
  ON disease_detections FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own detections"
  ON disease_detections FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Agronomists and admins can view all detections"
  ON disease_detections FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('agronomist', 'admin')
    )
  );

-- Treatments policies
CREATE POLICY "Users can view treatments for own detections"
  ON treatments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM disease_detections
      WHERE disease_detections.id = treatments.detection_id
      AND disease_detections.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert treatments for own detections"
  ON treatments FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM disease_detections
      WHERE disease_detections.id = treatments.detection_id
      AND disease_detections.user_id = auth.uid()
    )
  );

CREATE POLICY "Agronomists and admins can view all treatments"
  ON treatments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('agronomist', 'admin')
    )
  );

-- Sensor readings policies
CREATE POLICY "Users can view own sensor readings"
  ON sensor_readings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sensor readings"
  ON sensor_readings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all sensor readings"
  ON sensor_readings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Disease reports policies (community feature - visible to all)
CREATE POLICY "All authenticated users can view disease reports"
  ON disease_reports FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own disease reports"
  ON disease_reports FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own disease reports"
  ON disease_reports FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Agronomists and admins can update all disease reports"
  ON disease_reports FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('agronomist', 'admin')
    )
  );

-- Alerts policies (visible to all authenticated users)
CREATE POLICY "All authenticated users can view active alerts"
  ON alerts FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Admins can insert alerts"
  ON alerts FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update alerts"
  ON alerts FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- User alerts policies
CREATE POLICY "Users can view own alert interactions"
  ON user_alerts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alert interactions"
  ON user_alerts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own alert interactions"
  ON user_alerts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_disease_reports_updated_at
  BEFORE UPDATE ON disease_reports
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();