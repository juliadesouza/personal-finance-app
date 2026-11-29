import {
  createWishlistItem as createWishlistItemService,
  getWishlistItems as getWishlistItemsService,
  deleteWishlistItem as deleteWishlistItemService,
  updateWishlistItem as updateWishlistItemService,
} from "@/services/wishlist-service";
import type { WishlistItemsFilter } from "@/types/wishlist";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export const wishlistKeys = {
  all: ["wishlist"] as const,
  list: (filters: WishlistItemsFilter) =>
    [...wishlistKeys.all, "list", filters] as const,
};

export function useWishlist(
  filters: WishlistItemsFilter = {},
  options: { enabled?: boolean } = {},
) {
  const queryClient = useQueryClient();

  const getWishlistItems = useQuery({
    queryKey: wishlistKeys.list(filters),
    queryFn: () => getWishlistItemsService(filters),
    enabled: options.enabled ?? true,
    placeholderData: keepPreviousData,
  });

  const createWishlistItem = useMutation({
    mutationKey: ["create-wishlist-item"],
    mutationFn: createWishlistItemService,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
  });

  const deleteWishlistItem = useMutation({
    mutationKey: ["delete-wishlist-item"],
    mutationFn: deleteWishlistItemService,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
  });

  const updateWishlistItem = useMutation({
    mutationKey: ["update-expense"],
    mutationFn: updateWishlistItemService,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
  });

  return {
    getWishlistItems,
    createWishlistItem,
    deleteWishlistItem,
    updateWishlistItem,
  };
}
