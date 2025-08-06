import { describe, it, expect } from 'vitest';
import { sum } from '../src/sum';

describe('sum function', () => {
  it('should return 5 for sum(2, 3)', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('should return 0 for sum(-2, 2)', () => {
    expect(sum(-2, 2)).toBe(0);
  });
});
