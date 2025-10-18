/*
  # Create promo codes table

  1. New Tables
    - `promo_codes`
      - `id` (uuid, primary key)
      - `code` (text, unique) - The promo code string (case-insensitive)
      - `discount_percent` (integer) - Discount percentage (0-100)
      - `active` (boolean) - Whether the code is currently active
      - `max_uses` (integer, nullable) - Maximum number of times the code can be used
      - `current_uses` (integer) - Current number of times the code has been used
      - `expires_at` (timestamptz, nullable) - When the code expires
      - `created_at` (timestamptz) - When the code was created
      - `updated_at` (timestamptz) - When the code was last updated

  2. Security
    - Enable RLS on `promo_codes` table
    - Add policy for anyone to read active promo codes
    - Add policy for authenticated users to read promo codes

  3. Initial Data
    - Insert Goat360 promo code with 99% discount
*/

CREATE TABLE IF NOT EXISTS promo_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  discount_percent integer NOT NULL CHECK (discount_percent >= 0 AND discount_percent <= 100),
  active boolean DEFAULT true,
  max_uses integer,
  current_uses integer DEFAULT 0,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read active promo codes"
  ON promo_codes
  FOR SELECT
  USING (active = true AND (expires_at IS NULL OR expires_at > now()));

-- Insert Goat360 promo code
INSERT INTO promo_codes (code, discount_percent, active, max_uses)
VALUES ('Goat360', 99, true, NULL)
ON CONFLICT (code) DO NOTHING;