import { expect, test } from 'vitest';
import { STATUS_OPTIONS } from './crm-statuses';

test('site form inbound leads can be filtered and edited', () => {
  expect(STATUS_OPTIONS).toContain('inbound');
});
test('demo scheduled remains an editable lead status', () => {
  expect(STATUS_OPTIONS).toContain('demo_scheduled');
});
test('every database-supported status is available in the CRM', () => {
  expect(STATUS_OPTIONS).toEqual(['inbound', 'new', 'contacted', 'qualified', 'demo_scheduled', 'closed', 'not_interested']);
});