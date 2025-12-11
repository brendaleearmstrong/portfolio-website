/*
  # Update Email Notification Trigger Authentication
  
  Updates the notification function to properly authenticate with the edge function.
  Since the edge function has JWT verification disabled (verify_jwt: false),
  we can make the call without authentication headers.
  
  ## Changes Made:
  
  1. **Updated Notification Function**
    - Removes authentication header requirement
    - Simplifies HTTP request to edge function
    - Maintains async behavior
    - Still includes error handling
*/

-- Update function to make HTTP call without auth
CREATE OR REPLACE FUNCTION notify_new_contact_submission()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  request_id bigint;
  supabase_url text := 'https://xljyahfcedmlcxnqlfvf.supabase.co';
BEGIN
  -- Make async HTTP POST request to edge function
  SELECT net.http_post(
    url := supabase_url || '/functions/v1/notify-new-submission',
    headers := jsonb_build_object(
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object(
      'name', NEW.name,
      'email', NEW.email,
      'subject', NEW.subject,
      'message', NEW.message,
      'created_at', NEW.created_at
    )
  ) INTO request_id;
  
  -- Log the request
  RAISE LOG 'Email notification request sent for submission %, request_id: %', NEW.id, request_id;
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the insert
    RAISE LOG 'Failed to send email notification: %', SQLERRM;
    RETURN NEW;
END;
$$;