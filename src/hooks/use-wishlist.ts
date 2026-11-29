import { createWishlistItem as createWishlistItemService } from "@/services/wishlist-service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const wishlistKeys = {
  all: ["wishlist"] as const,
  //   list: (filters: FilterExpense) =>
  //     [...expensesKeys.all, "list", filters] as const,
  //   dates: () => [...expensesKeys.all, "dates"] as const,
  //   categories: (filters: FilterExpense) =>
  //     [...expensesKeys.all, "categories", filters] as const,
};

export function useWishlist() {
  const queryClient = useQueryClient();

  const createWishlistItem = useMutation({
    mutationKey: ["create-wishlist-item"],
    mutationFn: createWishlistItemService,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
      ]),
  });

  return {
    createWishlistItem,
  };
}
