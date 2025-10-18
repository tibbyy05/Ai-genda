/*
  # Add Stripe payment tracking fields

  1. Changes
    - Add `stripe_payment_intent_id` column to subscriptions table
    - Add `stripe_customer_id` column to profiles table
    - Add index on stripe_payment_intent_id for faster lookups
  
  2. Purpose
    - Track Stripe payment intent IDs for each subscription
    - Store Stripe customer IDs for recurring billing
    - Enable quick lookups of subscriptions by payment intent
*/

-- Add Stripe fields to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'stripe_customer_id'
  ) THEN
    ALTER TABLE profiles ADD COLUMN stripe_customer_id text DEFAULT '';
  END IF;
END $$;

-- Add Stripe fields to subscriptions table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'subscriptions' AND column_name = 'stripe_payment_intent_id'
  ) THEN
    ALTER TABLE subscriptions ADD COLUMN stripe_payment_intent_id text DEFAULT '';
  END IF;
END $$;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_payment_intent 
  ON subscriptions(stripe_payment_intent_id);

CREATE INDEX IF NOT EXISTS idx_profiles_stripe_customer 
  ON profiles(stripe_customer_id);
