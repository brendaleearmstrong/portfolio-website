/*
  # Enable HTTP Extension for Email Notifications
  
  Enables the http extension required for the database trigger to make HTTP requests
  to the edge function for email notifications.
  
  ## Changes Made:
  
  1. **Enable http Extension**
    - Required for making HTTP requests from database triggers
    - Used by notify_new_contact_submission function
*/

CREATE EXTENSION IF NOT EXISTS http WITH SCHEMA extensions;