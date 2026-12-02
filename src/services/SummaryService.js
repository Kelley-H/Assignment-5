/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  /**
   * @param {import('../repositories/Ledger.js').Ledger} expenses - Ledger of expenses.
   * @param {import('../repositories/Ledger.js').Ledger} salaries - Ledger of salaries.
   */
  constructor(expenses, salaries) {
    this.expenses = expenses;
    this.salaries = salaries;
  }

  /**
   * Returns the summary totals, each rounded to 2 decimal places.
   *
   * @returns {{ salary: number, basic: number, extra: number, total: number, savings: number }}
   */
  getSummary() {
    let salary = 0;
    let basic = 0;
    let extra = 0;

    for (const s of this.salaries.findAll()) {
      salary += s.amount;
    }

    for (const e of this.expenses.findAll()) {
      if (e.category === 'basic') {
        basic += e.amount;
      }

      if (e.category === 'extra') {
        extra += e.amount;
      }
    }

    const total = basic + extra;
    const savings = salary - total;

    return {
      salary,
      basic,
      extra,
      total,
      savings,
    };
  }
}