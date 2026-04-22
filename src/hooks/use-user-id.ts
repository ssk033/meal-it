import { useSession } from 'next-auth/react';

/**
 * Logged-in user id for meal plans and chat (NextAuth session).
 */
export function useUserId() {
  const { data: session, status } = useSession();
  const userId = session?.user?.id ?? null;
  const loading = status === 'loading';

  return { userId, loading };
}
