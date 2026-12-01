import { expect, test } from 'vitest';
import { getSignupError } from './signup-errors';

test('signup displays the duplicate-account response for HTTP 409', async () => {
  const error = { context: Response.json({ error: 'An account with this email already exists. Try signing in instead.' }, { status: 409 }) };
  expect(await getSignupError(error)).toBe('An account with this email already exists. Try signing in instead.');
});
test('signup displays validation responses for HTTP 400', async () => {
  expect(await getSignupError({ context: Response.json({ error: 'Please check the details you entered.' }, { status: 400 }) })).toBe('Please check the details you entered.');
});
test('signup handles network failures without a response', async () => {
  expect(await getSignupError(new Error('Network unavailable'))).toBe('We could not create your account. Please try again or contact support.');
});