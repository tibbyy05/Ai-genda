/*
  # Add Stripe price ID to promo codes

  1. Changes
    - Add `stripe_price_id` column to `promo_codes` table
    - Make `discount_percent` nullable since we can use either discount or price override
    - Update Goat360 promo code to use the new Stripe price ID

  2. Notes
    - When `stripe_price_id` is set, it overrides the normal price calculation
    - When `stripe_price_id` is null, use `discount_percent` for percentage-based discounts
*/

-- Add stripe_price_id column
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'promo_codes' AND column_name = 'stripe_price_id'
  ) THEN
    ALTER TABLE promo_codes ADD COLUMN stripe_price_id text;
  END IF;
END $$;

-- Make discount_percent nullable
ALTER TABLE promo_codes ALTER COLUMN discount_percent DROP NOT NULL;

-- Update Goat360 promo code to use Stripe price ID instead of discount
UPDATE promo_codes
SET 
  stripe_price_id = 'price_1SJQpqKDniZiIQ9BExnoiNzR',
  discount_percent = NULL
WHERE code = 'Goat360';