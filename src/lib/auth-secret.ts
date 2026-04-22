export function getAuthSecret(): string | undefined {
  return (
    process.env.AUTH_SECRET ||
    (process.env.NODE_ENV !== 'production'
      ? 'development-only-auth-secret-min-32-chars!'
      : undefined)
  );
}
