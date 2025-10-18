/*
  # Add Customer Information to OAuth Tokens Table

  1. Changes
    - Add `customer_account_number` column to `oauth_tokens` table
    - Add `customer_email` column to `oauth_tokens` table
    - Create trigger to automatically populate these fields from profiles
    - Create indexes for fast lookups by customer account number and email
    
  2. Purpose
    - Allows direct lookup of tokens by customer account number or email
    - Simplifies voice bot integration - no need to join tables
    - Denormalized for performance and ease of use
    
  3. Maintenance
    - Trigger keeps customer info in sync when tokens are inserted/updated
    - If customer email changes in profiles, we update oauth_tokens too
*/

-- Add customer_account_number and customer_email to oauth_tokens
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'oauth_tokens' AND column_name = 'customer_account_number'
  ) THEN
    ALTER TABLE oauth_tokens ADD COLUMN customer_account_number text;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'oauth_tokens' AND column_name = 'customer_email'
  ) THEN
    ALTER TABLE oauth_tokens ADD COLUMN customer_email text;
  END IF;
END $$;

-- Function to sync customer info to oauth_tokens on insert/update
CREATE OR REPLACE FUNCTION sync_customer_info_to_oauth_tokens()
RETURNS TRIGGER AS $$
BEGIN
  -- Get customer info from profiles and populate in oauth_tokens
  SELECT customer_account_number, email
  INTO NEW.customer_account_number, NEW.customer_email
  FROM profiles
  WHERE id = NEW.user_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to sync customer info when oauth tokens are inserted or updated
DROP TRIGGER IF EXISTS sync_oauth_tokens_customer_info ON oauth_tokens;
CREATE TRIGGER sync_oauth_tokens_customer_info
  BEFORE INSERT OR UPDATE ON oauth_tokens
  FOR EACH ROW
  EXECUTE FUNCTION sync_customer_info_to_oauth_tokens();

-- Function to update oauth_tokens when profile email/account number changes
CREATE OR REPLACE FUNCTION sync_profile_changes_to_oauth_tokens()
RETURNS TRIGGER AS $$
BEGIN
  -- Update oauth_tokens with new customer info
  UPDATE oauth_tokens
  SET 
    customer_account_number = NEW.customer_account_number,
    customer_email = NEW.email
  WHERE user_id = NEW.id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to sync profile changes to oauth_tokens
DROP TRIGGER IF EXISTS sync_profile_to_oauth_tokens ON profiles;
CREATE TRIGGER sync_profile_to_oauth_tokens
  AFTER UPDATE ON profiles
  FOR EACH ROW
  WHEN (OLD.email IS DISTINCT FROM NEW.email OR OLD.customer_account_number IS DISTINCT FROM NEW.customer_account_number)
  EXECUTE FUNCTION sync_profile_changes_to_oauth_tokens();

-- Create indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_oauth_tokens_customer_account_number ON oauth_tokens(customer_account_number);
CREATE INDEX IF NOT EXISTS idx_oauth_tokens_customer_email ON oauth_tokens(customer_email);

-- Populate existing records with customer info
UPDATE oauth_tokens ot
SET 
  customer_account_number = p.customer_account_number,
  customer_email = p.email
FROM profiles p
WHERE ot.user_id = p.id
AND ot.customer_account_number IS NULL;