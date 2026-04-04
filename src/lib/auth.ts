// TODO: Replace with real Clerk auth when NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is set
export const mockUser = {
  id: 'mock-user-1',
  name: 'Alex Chen',
  email: 'alex@meridianagency.com',
  companyId: 'mock-company-1',
};

export function getUser() {
  // TODO: Check for Clerk env vars and use real auth
  // if (process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) { ... }
  return mockUser;
}
