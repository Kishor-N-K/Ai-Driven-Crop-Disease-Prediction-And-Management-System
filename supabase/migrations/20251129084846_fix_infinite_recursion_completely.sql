/*
  # Fix Infinite Recursion in Profiles Policies

  ## Problem
  The admin policy was still causing infinite recursion by querying profiles table
  within a profiles policy.

  ## Solution
  Remove the problematic admin policy entirely. Admins should use service role key
  or we'll add a separate view later if needed.

  ## Changes
  1. Drop the admin policy that causes recursion
  2. Keep only the simple policies that don't query profiles table

  ## Security
  - Users can insert, select, and update only their own profile
  - No circular dependencies or recursion
*/

-- Drop the problematic admin policy
DROP POLICY IF EXISTS "Admins can select all profiles" ON profiles;

-- The remaining policies are safe:
-- 1. "Users can insert own profile" - uses auth.uid() only
-- 2. "Users can select own profile" - uses auth.uid() only  
-- 3. "Users can update own profile" - uses auth.uid() only

-- These policies don't query the profiles table, so no recursion