/**
 * The key that signs and verifies login tokens. There is deliberately no fallback:
 * a built-in value would let anyone who has read the source forge a token.
 */
export const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret?.trim()) {
    throw new Error('JWT_SECRET is not set. Set it to a long random value before starting the server.');
  }
  return secret;
};
