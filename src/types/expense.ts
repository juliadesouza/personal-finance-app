export type Expense = {
  id: number;
  title: string;
  amount: number;
  date: string;
  category: { id: number; title: string; color: string };
  payment: { id: number; title: string; color: string };
  type: { id: number; title: string; color: string; percentage: number };
  installmentsTotal: number;
  installmentNumber: number;
  isSimulation: boolean;
};

export type ExpenseData = {
  title: string;
  amount: number;
  date: string;
  categoryId: number;
  typeId: number;
  paymentMethodId: number;
  installments: number;
  isSimulation: boolean;
};

export type ExpenseSortField =
  | "date"
  | "title"
  | "category"
  | "type"
  | "payment";

export type FilterExpense = {
  month?: number;
  year?: number;
  search?: string;
  sortBy?: "title" | "date" | "category" | "payment" | "type";
  order?: "asc" | "desc";
  page?: number;
  pageSize?: number;
};

export type PaginatedExpenses = {
  items: Expense[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type UpdateExpense = {
  id: number;
  expense: ExpenseData;
};

export type CategoryData = {
  title: string;
  color: string;
};

export type Category = {
  id: number;
  title: string;
  color: string;
};

export type PaymentMethodData = {
  title: string;
  color: string;
};

export type PaymentMethod = {
  id: number;
  title: string;
  color: string;
};

export type Type = {
  id: number;
  title: string;
  color: string;
  percentage: number;
};

export const SETTINGS_TYPES = {
  EXPENSE_CATEGORY: "expense-category",
  EXPENSE_PAYMENT_METHOD: "expense-payment-method",
  EXPENSE_TYPE: "expense-type",
  WISHLIST_CATEGORY: "wishlist-category",
  WISHLIST_TAG: "wishlist-tag",
} as const;

export type SettingsType = (typeof SETTINGS_TYPES)[keyof typeof SETTINGS_TYPES];

export type AddableSettingType = Exclude<
  SettingsType,
  typeof SETTINGS_TYPES.EXPENSE_TYPE
>;
