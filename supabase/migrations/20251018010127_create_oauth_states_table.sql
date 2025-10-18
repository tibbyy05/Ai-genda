/*
  # Create OAuth States Table

  1. New Tables
    - `oauth_states`
      - `id` (uuid, primary key)
      - `state` (text, unique) - The OAuth state parameter
      - `user_id` (uuid, references auth.users) - User initiating OAuth
      - `expires_at` (timestamptz) - When this state expires
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `oauth_states` table
    - Users can only insert their own states
    - Anyone can read states (needed for callback validation)
    - Auto-cleanup of expired states

  3. Notes
    - States are short-lived (10 minutes) to prevent replay attacks
    - Used to verify OAuth callback authenticity
*/

CREATE TABLE IF NOT EXISTS oauth_states (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  state text UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE oauth_states ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own OAuth states"
  ON oauth_states FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can read OAuth states for validation"
  ON oauth_states FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can delete own OAuth states"
  ON oauth_states FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create index for faster state lookups
CREATE INDEX IF NOT EXISTS idx_oauth_states_state ON oauth_states(state);
CREATE INDEX IF NOT EXISTS idx_oauth_states_expires_at ON oauth_states(expires_at);

-- Function to clean up expired states
CREATE OR REPLACE FUNCTION cleanup_expired_oauth_states()
RETURNS void AS $$
BEGIN
  DELETE FROM oauth_states WHERE expires_at < now();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;