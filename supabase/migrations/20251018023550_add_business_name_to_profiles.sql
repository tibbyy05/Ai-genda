/*
  # Add business_name column to profiles

  1. Changes
    - Add `business_name` column to `profiles` table (text, optional)
    - Column allows users to store their business name
  
  2. Notes
    - Uses IF NOT EXISTS to prevent errors if column already exists
    - No default value needed as this is optional information
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'business_name'
  ) THEN
    ALTER TABLE profiles ADD COLUMN business_name text;
  END IF;
END $$;
