import { supabase } from '@/integrations/supabase/client';

// A signup becomes qualified; moving its status must not remove it from CRM totals.
export async function loadCrmLeadSummary(limit = 8) {
  const { data, error, count } = await supabase
    .from('sales_prospects')
    .select('id, university_name, contact_name, contact_email, contact_title, status, discovered_at, notes', { count: 'exact' })
    .order('discovered_at', { ascending: false, nullsFirst: false })
    .limit(limit);
  if (error) throw error;
  if (count === null) throw new Error('Could not load the CRM lead count');
  return { rows: data ?? [], count };
}