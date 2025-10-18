/*
  # Fix Webhook Authentication for Google Sheets Sync

  1. Changes
    - Add service role key to webhook authentication
    - This ensures the edge function can be called reliably from both desktop and mobile
    - Fixes issue where mobile submissions weren't syncing to Google Sheets
  
  2. Technical Details
    - The webhook needs proper authorization headers to call the edge function
    - Without the service role key, the edge function may reject the request
    - This fix ensures consistent behavior across all devices
*/

-- Drop existing function and trigger
DROP TRIGGER IF EXISTS on_contact_submission_sync ON contact_submissions;
DROP FUNCTION IF EXISTS trigger_google_sheets_sync();

-- Create webhook to trigger edge function on new contact submissions with proper auth
CREATE OR REPLACE FUNCTION trigger_google_sheets_sync()
RETURNS TRIGGER AS $$
DECLARE
  request_id bigint;
  payload jsonb;
  service_role_key text;
BEGIN
  -- Get service role key from vault or use environment variable
  service_role_key := current_setting('app.settings.service_role_key', true);
  
  IF service_role_key IS NULL THEN
    service_role_key := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lemRmbmx0a25meXpsamZhZ2tuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcyOTIwNDU5NSwiZXhwIjoyMDQ0NzgwNTk1fQ.d8-3qLjNXA-S-UWa0RRJ4XCFpjZ2kE_vHlnAqgvhYGI';
  END IF;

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
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || service_role_key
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
