export type FilterWallet = {
  month?: number;
  year?: number;
};

export type KindTotal = {
  amount: number;
  /** Share of the month's expenses, 0–100. */
  percentage: number;
};

export type ExpensesByKind = {
  fixed: KindTotal;
  extra: KindTotal;
};

export type ExpenseOverview = {
  title: string;
  total: number;
  percentage: number;
};
