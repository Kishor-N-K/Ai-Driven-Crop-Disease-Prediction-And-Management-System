/*
  # Add DELETE policy for disease detections

  1. Changes
    - Add DELETE policy to disease_detections table to allow users to delete their own scan records
  
  2. Security
    - Users can only delete their own detections (checked via auth.uid() = user_id)
    - Policy is restricted to authenticated users only
*/

CREATE POLICY "Users can delete own detections"
  ON disease_detections
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
