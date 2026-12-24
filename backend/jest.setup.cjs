// Tests sign and verify tokens, and the server has no built-in secret.
process.env.JWT_SECRET ||= 'test-only-secret';
