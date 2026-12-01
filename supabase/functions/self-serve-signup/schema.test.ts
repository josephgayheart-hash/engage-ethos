import { BodySchema } from './schema.ts';

const input = { email: 'signup-test@example.com', password: 'Example-test-1234', firstName: 'Test', lastName: 'Person' };

Deno.test('signup accepts an omitted organization and names a personal workspace', () => {
  const result = BodySchema.parse(input);
  if (result.institutionName !== "Test Person's Workspace") throw new Error('Expected personal workspace');
});
Deno.test('signup accepts a blank organization', () => {
  const result = BodySchema.parse({ ...input, institutionName: '  ' });
  if (result.institutionName !== "Test Person's Workspace") throw new Error('Expected personal workspace');
});
Deno.test('signup preserves a provided organization', () => {
  const result = BodySchema.parse({ ...input, institutionName: ' Example College ' });
  if (result.institutionName !== 'Example College') throw new Error('Expected trimmed organization');
});
Deno.test('signup still rejects invalid required details', () => {
  if (BodySchema.safeParse({ ...input, firstName: '  ' }).success) throw new Error('Blank first name accepted');
});