/*
  # Remove Database Trigger
  
  Removes the database trigger to simplify the email notification system.
  The edge function will now handle both database insertion and email sending.
  
  ## Changes Made:
  
  1. **Drop Trigger**
    - Remove the automatic trigger on contact_submissions
    
  2. **Drop Function**
    - Remove the notify_new_contact_submission function
*/

DROP TRIGGER IF EXISTS on_contact_submission_created ON contact_submissions;
DROP FUNCTION IF EXISTS notify_new_contact_submission();