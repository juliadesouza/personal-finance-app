import type {
  ExpenseData,
  FilterExpense,
  UpdateExpense,
  CategoryData,
  PaymentMethodData,
} from "@/types/expense";
import { api } from "./api";

export async function getExpenses(filters: FilterExpense) {
  const { data } = await api.get("/expenses", { params: filters });
  return data;
}

export async function getDates() {
  const { data } = await api.get("/expenses/dates");
  return data;
}

export async function createExpense(expense: ExpenseData) {
  const { data } = await api.post("/expenses", { ...expense });
  return data;
}

export async function deleteExpense(id: number) {
  const { data } = await api.delete(`/expenses/${id}`);
  return data;
}

export async function updateExpense({ id, expense }: UpdateExpense) {
  const { data } = await api.patch(`/expenses/${id}`, { ...expense });
  return data;
}

export async function getExpensesByCategory(filters: FilterExpense) {
  const { data } = await api.get("/expenses/summary/by-category'", {
    params: filters,
  });
  return data;
}

export async function getCategories() {
  const { data } = await api.get("/expenses/categories");
  return data;
}

export async function createCategory({ title, color }: CategoryData) {
  const { data } = await api.post("/expenses/categories", {
    title,
    color,
  });
  return data;
}

export async function deleteCategory(id: number) {
  const { data } = await api.delete(`/expenses/categories/${id}`);
  return data;
}

export async function getPayments() {
  const { data } = await api.get("/expenses/payment-methods");
  return data;
}

export async function createPayment({ title, color }: PaymentMethodData) {
  const { data } = await api.post("/expenses/payment-methods", {
    title,
    color,
  });
  return data;
}

export async function deletePayment(id: number) {
  const { data } = await api.delete(`/expenses/payment-methods/${id}`);
  return data;
}

export async function getTypes() {
  const { data } = await api.get("/expenses/types");
  return data;
}
