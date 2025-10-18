/*
  # Create Google Sheets Webhook for Contact Submissions

  1. Changes
    - Creates a database webhook that triggers the edge function when new contacts are submitted
    - Automatically syncs contact form data to Google Sheets in real-time
  
  2. Security
    - Webhook uses Supabase's built-in authentication
*/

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

  SELECT net.http_post(
    url := current_setting('app.settings.supabase_url') || '/functions/v1/sync-to-google-sheets',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key')
    ),
    body := payload
  ) INTO request_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger
DROP TRIGGER IF EXISTS on_contact_submission_sync ON contact_submissions;
CREATE TRIGGER on_contact_submission_sync
  AFTER INSERT ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION trigger_google_sheets_sync();