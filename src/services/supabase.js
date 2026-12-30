import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const hasSupabaseConfig = Boolean(url && key && !url.includes('YOUR_PROJECT') && !key.includes('YOUR_SUPABASE'));
export const supabase = hasSupabaseConfig
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : null;

export async function signUp(email, password, name) {
  if (!supabase) return { user: { id: `demo-${Date.now()}`, email, user_metadata: { full_name: name } }, session: { access_token: 'demo-token' } };
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
  if (error) throw error;
  return data;
}
export async function signIn(email, password) {
  if (!supabase) {
    if (password.length < 6) throw new Error('Password must contain at least 6 characters.');
    return { user: { id: `demo-${email}`, email, user_metadata: { full_name: email.split('@')[0] } }, session: { access_token: 'demo-token' } };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}
export async function signOut() {
  if (supabase) { const { error } = await supabase.auth.signOut(); if (error) throw error; }
}
export async function sendPasswordReset(email) {
  if (!supabase) throw new Error('Password recovery requires Supabase credentials. Configure your .env file first.');
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
  if (error) throw error;
}
export async function updatePassword(password) {
  if (!supabase) throw new Error('Password updates require Supabase credentials.');
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}