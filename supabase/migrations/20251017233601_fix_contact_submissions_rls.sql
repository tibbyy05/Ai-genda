/*
  # Fix Contact Submissions RLS Policy

  1. Changes
    - Update INSERT policy to allow both anonymous and authenticated users to submit the contact form
    
  2. Security
    - Maintains secure access - anyone can submit but only authenticated users can read
*/

DROP POLICY IF EXISTS "Anyone can submit contact form" ON contact_submissions;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
