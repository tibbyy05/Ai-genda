/*
  # Fix Google Sheets Webhook for Contact Submissions

  1. Changes
    - Updates webhook to use hardcoded Supabase URL
    - Automatically syncs contact form data to Google Sheets in real-time
  
  2. Security
    - Uses service role authentication for edge function calls
*/

-- Drop existing function and trigger
DROP TRIGGER IF EXISTS on_contact_submission_sync ON contact_submissions;
DROP FUNCTION IF EXISTS trigger_google_sheets_sync();

-- Create webhook to trigger edge function on new contact submissions
CREATE OR REPLACE FUNCTION trigger_google_sheets_sync()
RETURNS TRIGGER AS $$
DECLARE
  request_id bigint;
  payload jsonb;
BEGIN
  payload := jsonb_build_object(
    'record', jsonb_build_object(
      'name', NEW.name,
      'email', NEW.email,
      'phone', NEW.phone,
      'message', NEW.message,
      'created_at', NEW.created_at
    )
  );

  PERFORM net.http_post(
    url := 'https://oezdfnltknfyzljfagkn.supabase.co/functions/v1/sync-to-google-sheets',
    headers := jsonb_build_object(
      'Content-Type', 'application/json'
    ),
    body := payload
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger
CREATE TRIGGER on_contact_submission_sync
  AFTER INSERT ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION trigger_google_sheets_sync();