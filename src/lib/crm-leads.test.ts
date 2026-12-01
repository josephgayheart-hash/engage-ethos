import { expect, test, vi } from 'vitest';

const query = vi.hoisted(() => ({
  select: vi.fn(), order: vi.fn(), limit: vi.fn(),
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: vi.fn(() => query) } }));
import { loadCrmLeadSummary } from './crm-leads';

test('three CRM leads remain counted when signups are qualified and only one recent row is displayed', async () => {
  query.select.mockReturnValue(query);
  query.order.mockReturnValue(query);
  query.limit.mockResolvedValue({ data: [{ id: 'signup', status: 'qualified' }], count: 3, error: null });
  const result = await loadCrmLeadSummary(1);
  expect(result.count).toBe(3);
  expect(result.rows).toHaveLength(1);
  expect(query.select).toHaveBeenCalledWith(expect.any(String), { count: 'exact' });
  expect(query.limit).toHaveBeenCalledWith(1);
});

test('a failed CRM read is not reported as zero leads', async () => {
  query.select.mockReturnValue(query);
  query.order.mockReturnValue(query);
  query.limit.mockResolvedValue({ data: null, count: null, error: new Error('Permission denied') });
  await expect(loadCrmLeadSummary()).rejects.toThrow('Permission denied');
});