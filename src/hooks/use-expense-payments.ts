import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getPayments as getPaymentsService,
  createPayment as createPaymentService,
  deletePayment as deletePaymentService,
} from "@/services/expenses-service";
import { type PaymentMethodData } from "@/types/expense";

export function useExpensePayments() {
  const queryClient = useQueryClient();

  const getPayments = useQuery({
    queryKey: ["expense-payments"],
    queryFn: getPaymentsService,
  });

  const createPayment = useMutation({
    mutationKey: ["create-expense-payment"],
    mutationFn: (data: PaymentMethodData) => createPaymentService(data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["expense-payments"] }),
  });

  const deletePayment = useMutation({
    mutationKey: ["delete-expense-payment"],
    mutationFn: (id: number) => deletePaymentService(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["expense-payments"] }),
  });

  return { getPayments, createPayment, deletePayment };
}
