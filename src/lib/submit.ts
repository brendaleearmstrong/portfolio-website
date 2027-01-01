export interface Submission {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Sends to the existing Supabase edge function (saves the submission and emails Brenda).
export async function submitMessage(data: Submission): Promise<void> {
  const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
}
