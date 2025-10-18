/*
  # Add billing ZIP code to subscriptions

  1. Changes
    - Add `billing_zip_code` column to `subscriptions` table
    - This is required for credit card processing
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'subscriptions' AND column_name = 'billing_zip_code'
  ) THEN
    ALTER TABLE subscriptions ADD COLUMN billing_zip_code text;
  END IF;
END $$;