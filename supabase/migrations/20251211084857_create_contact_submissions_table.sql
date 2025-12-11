/*
  # Create contact form submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text) - Name of the person submitting the form
      - `email` (text) - Email address of the submitter
      - `subject` (text) - Subject of the message
      - `message` (text) - The message content
      - `created_at` (timestamptz) - Timestamp when the submission was created
      - `read` (boolean) - Flag to mark if the submission has been read
  
  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy allowing anyone to insert (public form submission)
    - Add policy allowing authenticated users to read all submissions (for admin access)
  
  3. Notes
    - The table stores all contact form submissions
    - Public users can submit forms (insert only)
    - Only authenticated users can read submissions (intended for site owner)
    - Email notifications can be set up later through Supabase's built-in features
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  read boolean DEFAULT false
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update submissions"
  ON contact_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);