/*
  # Remove Contact Sync Trigger

  1. Changes
    - Drop the trigger that was causing errors due to missing configuration
    - Drop the trigger function
    
  2. Notes
    - Contact submissions will still be saved to the database
    - Google Sheets sync can be set up later with proper configuration
*/

DROP TRIGGER IF EXISTS on_contact_submission_insert ON contact_submissions;
DROP FUNCTION IF EXISTS sync_contact_to_sheets();
