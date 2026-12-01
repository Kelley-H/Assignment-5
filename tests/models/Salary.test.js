import { describe, it, expect, beforeEach } from 'vitest';
import { Salary } from '../../src/models/Salary.js';

// TODO: Import expect and beforeEach from 'vitest'.
// TODO: Import Salary.

describe('Salary', () => {
  let salary;
  // TODO: Create a valid salary in beforeEach, as in Expense.test.js.
  beforeEach(() => {
    salary = new Salary({ amount: 42.756, date: '2026-11-10' });
  });

  // TODO: Replace each it.todo with an it test. Add any other cases you think of.
  it('stores the amount and pay date', () => {
    expect(salary.amount).toBe(42.76);
    expect(salary.date).toBe('2026-11-10');

  });

  it('rounds the amount to 2 decimal places', () => {
    expect(salary.amount).toBe(42.76);
  });

  describe('validate()', () => {
    it('returns no errors for a valid salary', () => {
      expect(salary.validate()).toEqual([]);
    });

    it('rejects an amount of zero', () => {
      salary.amount = 0;

      expect(salary.validate()).toEqual(['amount must be a number greater than 0']);
    });

    it('rejects a negative amount', () => {
      const salary = new Salary({
        amount: -42.75,
        date: '2026-11-10'
      });

      expect(salary.validate()).toEqual(['amount must be a number greater than 0']);
    });

    it('rejects a pay date in the wrong format', () => {
      salary.date = '11-10-2026';
      expect(salary.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });

    it('rejects a pay date that does not exist', () => {
      salary.date = '';

      expect(salary.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });

  });
});