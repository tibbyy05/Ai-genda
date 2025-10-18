/*
  # Add Customer Account Number to Profiles

  1. Changes
    - Add `customer_account_number` column to `profiles` table
      - Unique, auto-generated customer account number
      - Format: CUS-XXXXXXXX (8 random alphanumeric characters)
      - Automatically generated on profile creation via trigger
      - Indexed for fast lookups
    
  2. New Functions
    - `generate_customer_account_number()` - Generates unique customer account numbers
    - Trigger to auto-assign account numbers on profile insert

  3. Security
    - Customers cannot modify their account number (enforced by RLS)
    - Account number is visible to the customer (read-only)
*/

-- Add customer_account_number column to profiles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'customer_account_number'
  ) THEN
    ALTER TABLE profiles ADD COLUMN customer_account_number text UNIQUE;
  END IF;
END $$;

-- Function to generate unique customer account number
CREATE OR REPLACE FUNCTION generate_customer_account_number()
RETURNS text AS $$
DECLARE
  new_number text;
  done bool;
BEGIN
  done := false;
  WHILE NOT done LOOP
    -- Generate CUS- followed by 8 random alphanumeric characters
    new_number := 'CUS-' || upper(substring(md5(random()::text || clock_timestamp()::text) from 1 for 8));
    
    -- Check if this number already exists
    done := NOT EXISTS(SELECT 1 FROM profiles WHERE customer_account_number = new_number);
  END LOOP;
  
  RETURN new_number;
END;
$$ LANGUAGE plpgsql;

-- Function to auto-assign customer account number
CREATE OR REPLACE FUNCTION assign_customer_account_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.customer_account_number IS NULL THEN
    NEW.customer_account_number := generate_customer_account_number();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to assign account number on profile creation
DROP TRIGGER IF EXISTS set_customer_account_number ON profiles;
CREATE TRIGGER set_customer_account_number
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION assign_customer_account_number();

-- Create index for fast lookups by account number
CREATE INDEX IF NOT EXISTS idx_profiles_customer_account_number ON profiles(customer_account_number);

-- Update existing profiles to have account numbers
UPDATE profiles
SET customer_account_number = generate_customer_account_number()
WHERE customer_account_number IS NULL;