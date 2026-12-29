
import { supabase } from '../../lib/supabaseClient';

export async function portalAdmin(action, payload = {}) {
  const { data: { session }, error } =
    await supabase.auth.getSession();

  if (error || !session) {
    throw new Error(
      'Please sign in again using your ERP account.'
    );
  }

  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/bright-api`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY
      },
      body: JSON.stringify({ action, ...payload })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || 'Customer portal request failed'
    );
  }

  return data;
}
