/*
  # Setup Email Notification Trigger
  
  Creates an automatic email notification system that sends an email to brendabendiksen@gmail.com
  whenever a new contact form submission is created.
  
  ## Changes Made:
  
  1. **Extension Setup**
    - Enables `pg_net` extension for making HTTP requests from PostgreSQL
  
  2. **Notification Function**
    - Creates `notify_new_contact_submission()` function
    - Automatically triggered after new contact submissions
    - Makes async HTTP POST request to the edge function
    - Sends submission data in JSON format
    - Uses service role key for authentication
  
  3. **Database Trigger**
    - Creates `on_contact_submission_created` trigger
    - Fires after each INSERT on `contact_submissions` table
    - Executes the notification function automatically
  
  ## How It Works:
  
  When a new contact submission is inserted into the database:
  1. Trigger fires automatically
  2. Calls the notification function with the new submission data
  3. Function makes HTTP request to notify-new-submission edge function
  4. Edge function sends email to brendabendiksen@gmail.com
  5. Process happens asynchronously (doesn't block the insert)
  
  ## Important Notes:
  
  - Email notifications require RESEND_API_KEY to be configured in edge function secrets
  - The notification happens asynchronously and won't block the contact form submission
  - If email sending fails, the submission will still be saved to the database
*/

-- Enable pg_net extension for making HTTP requests from PostgreSQL
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Create function to notify about new contact submissions
CREATE OR REPLACE FUNCTION notify_new_contact_submission()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  request_id bigint;
  supabase_url text := 'https://xljyahfcedmlcxnqlfvf.supabase.co';
  service_key text := current_setting('app.settings.service_role_key', true);
BEGIN
  -- Make async HTTP POST request to edge function
  SELECT net.http_post(
    url := supabase_url || '/functions/v1/notify-new-submission',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || coalesce(service_key, '')
    ),
    body := jsonb_build_object(
      'name', NEW.name,
      'email', NEW.email,
      'subject', NEW.subject,
      'message', NEW.message,
      'created_at', NEW.created_at
    )
  ) INTO request_id;
  
  -- Log the request (optional)
  RAISE LOG 'Email notification request sent for submission %, request_id: %', NEW.id, request_id;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the insert
    RAISE LOG 'Failed to send email notification: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Create trigger to fire on new contact submissions
DROP TRIGGER IF EXISTS on_contact_submission_created ON contact_submissions;

CREATE TRIGGER on_contact_submission_created
  AFTER INSERT ON contact_submissions
  FOR EACH ROW
  EXECUTE FUNCTION notify_new_contact_submission();