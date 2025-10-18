/*
  # Create Database Trigger for Google Sheets Sync

  1. Changes
    - Create a trigger function that calls the Edge Function when a new contact submission is inserted
    - Create a trigger on contact_submissions table to invoke the function after INSERT

  2. Notes
    - The trigger will automatically sync new contact submissions to Google Sheets
    - Uses pg_net extension to make HTTP requests from the database
    - Runs asynchronously to not block the insert operation
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_extension WHERE extname = 'pg_net'
  ) THEN
    CREATE EXTENSION IF NOT EXISTS pg_net;
  END IF;
END $$;

CREATE OR REPLACE FUNCTION sync_contact_to_sheets()
RETURNS TRIGGER AS $$
DECLARE
  request_id bigint;
  function_url text;
BEGIN
  function_url := current_setting('app.settings.supabase_url', true) || '/functions/v1/sync-to-google-sheets';
  
  SELECT net.http_post(
    url := function_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
    ),
    body := jsonb_build_object('record', row_to_json(NEW))
  ) INTO request_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_contact_submission_insert ON contact_submissions;

CREATE TRIGGER on_contact_submission_insert
  AFTER INSERT ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION sync_contact_to_sheets();
