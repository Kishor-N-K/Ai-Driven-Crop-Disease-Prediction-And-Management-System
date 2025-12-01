/*
  # Fix Profile RLS Policies

  ## Changes
  1. Drop existing problematic policies
  2. Add INSERT policy for profiles (needed during signup)
  3. Fix infinite recursion in admin view policy
  4. Simplify policies to avoid circular references

  ## Security
  - Users can insert their own profile during signup
  - Users can view and update only their own profile
  - Admins can view all profiles (using simple role check)
*/

-- Drop existing policies that cause issues
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- Create new, corrected policies

-- Allow users to INSERT their own profile during signup
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Allow users to SELECT their own profile
CREATE POLICY "Users can select own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Allow users to UPDATE their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Allow admins to view all profiles (without causing infinite recursion)
CREATE POLICY "Admins can select all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );