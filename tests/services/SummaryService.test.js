import { describe, it, expect } from 'vitest';
import { SummaryService } from '../../src/services/SummaryService.js';
import { Expense } from '../../src/models/Expense.js';
import { Salary } from '../../src/models/Salary.js';

describe('SummaryService', () => {
  // TODO: Make a fake ledger for your tests. It only needs a findAll()
  //       method that returns a list of entries. For example:
  //
  const expenses = {
    findAll() {
      return [
        new Expense({ description: 'Rent', amount: 314, category: 'basic', date: '2026-11-01' }),
        new Expense({ description: 'Movie', amount: 1123, category: 'extra', date: '2026-11-05' }),
      ];
    },
  };

  const salaries = {
    findAll() {
      return [new Salary({ amount: 15000, date: '2026-02-25' })];
    },
  };

  // TODO: Replace each it.todo with an it test. Add any other cases you think of.
  describe('getSummary()', () => {
    it('returns all zeros when there are no expenses or salaries', () => {
      const emptyExpenses = {
        findAll() {
          return [];
        },
      };

      const emptySalaries = {
        findAll() {
          return [];
        },
      };

      const summary = new SummaryService(
        emptyExpenses,
        emptySalaries
      ).getSummary();

      expect(summary).toEqual({
        basic: 0,
        extra: 0,
        salary: 0,
        total: 0,
        savings: 0,
      });
    });
    it('adds up all salaries', () => {
      const summary = new SummaryService(expenses, salaries).getSummary();
      expect(summary.salary).toBe(15000);
    });
    it('adds up basic and extra expenses separately', () => {
      const summary = new SummaryService(expenses, salaries).getSummary();
      expect(summary.basic).toBe(314);
      expect(summary.extra).toBe(1123);
    });
    it('calculates the total of all expenses', () => {
      const summary = new SummaryService(expenses, salaries).getSummary();
      expect(summary.total).toBe(1437);
    });
    it('calculates savings as total salary minus total expenses', () => {
      const summary = new SummaryService(expenses, salaries).getSummary();
      expect(summary.savings).toBe(13563);
    });
    it('returns negative savings when expenses are higher than salary', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({ description: 'Rent', amount: 314159, category: 'basic', date: '2026-11-01' }),
            new Expense({ description: 'Movie', amount: 1123, category: 'extra', date: '2026-11-05' }),
          ];
        },
      };

      const salaries = {
        findAll() {
          return [new Salary({ amount: 15000, date: '2026-02-25' })];
        },
      };

      const summary = new SummaryService(
        expenses,
        salaries
      ).getSummary();

      expect(summary).toEqual({
        basic: 314159,
        extra: 1123,
        salary: 15000,
        total: 315282,
        savings: -300282,
      });
    });
    it('rounds totals to 2 decimal places', () => {
      const expenses = {
        findAll() {
          return [
            new Expense({ description: 'Rent', amount: 314.159, category: 'basic', date: '2026-11-01' }),
          ];
        },
      };

      const salaries = {
        findAll() {
          return [new Salary({ amount: 15000.259, date: '2026-02-25' })];
        },
      };

      const summary = new SummaryService(
        expenses,
        salaries
      ).getSummary();

      expect(summary.salary).toEqual(15000.26);
      expect(summary.basic).toEqual(314.16);
    });
  });
});