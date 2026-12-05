import type { QueryClient } from "@tanstack/react-query";
import { expensesKeys } from "@/hooks/use-expenses";
import { walletKeys } from "@/hooks/use-wallet";

/**
 * Expense lists and the wallet show category, payment method and type
 * titles, colours and budget shares, so refresh them after editing those.
 */
export function invalidateExpenseSettings(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: expensesKeys.all }),
    queryClient.invalidateQueries({ queryKey: walletKeys.all }),
  ]);
}
