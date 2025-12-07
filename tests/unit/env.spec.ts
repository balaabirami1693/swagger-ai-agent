import { describe, it, expect } from 'vitest';
import env from '../../src/core/env';

describe('env loader', () => {
  it('provides required properties', () => {
    expect(env).toHaveProperty('NODE_ENV');
    expect(env).toHaveProperty('PORT');
    expect(env).toHaveProperty('LOG_LEVEL');
    expect(typeof env.PORT).toBe('number');
  });
});
