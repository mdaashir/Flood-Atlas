import { getJwtSecret } from './utils/jwtSecret';

describe('getJwtSecret', () => {
  const original = process.env.JWT_SECRET;

  afterEach(() => {
    process.env.JWT_SECRET = original;
  });

  it('returns the configured secret', () => {
    process.env.JWT_SECRET = 'configured';
    expect(getJwtSecret()).toBe('configured');
  });

  it.each([undefined, '', '   '])('refuses to fall back when the variable is %j', value => {
    if (value === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = value;
    }
    expect(() => getJwtSecret()).toThrow('JWT_SECRET is not set');
  });
});
