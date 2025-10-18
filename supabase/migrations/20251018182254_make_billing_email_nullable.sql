/*
  # Make billing_email nullable in subscriptions table

  1. Changes
    - Alter `billing_email` column to allow NULL values
    - This allows subscriptions to be created without billing_email
*/

ALTER TABLE subscriptions ALTER COLUMN billing_email DROP NOT NULL;