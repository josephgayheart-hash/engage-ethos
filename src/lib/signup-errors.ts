const fallback = 'We could not create your account. Please try again or contact support.';

export async function getSignupError(error: unknown): Promise<string> {
  if (!error || typeof error !== 'object' || !('context' in error) || !(error.context instanceof Response)) return fallback;
  try {
    const body: unknown = await error.context.clone().json();
    if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') return body.error;
  } catch {
    // Network failures and non-JSON responses still receive a useful fallback.
  }
  return fallback;
}