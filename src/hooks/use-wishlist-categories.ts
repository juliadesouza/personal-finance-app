import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCategories as getCategoriesService,
  createCategory as createCategoryService,
  deleteCategory as deleteCategoryService,
  updateCategory as updateCategoryService,
} from "@/services/wishlist-service";
import { wishlistKeys } from "@/hooks/use-wishlist";
import { type CategoryData } from "@/types/wishlist";

export function useWishlistCategories() {
  const queryClient = useQueryClient();

  const getCategories = useQuery({
    queryKey: ["wishlist-categories"],
    queryFn: getCategoriesService,
  });

  const createCategory = useMutation({
    mutationKey: ["create-wishlist-category"],
    mutationFn: (data: CategoryData) => createCategoryService(data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-categories"] }),
  });

  const deleteCategory = useMutation({
    mutationKey: ["delete-wishlist-category"],
    mutationFn: (id: number) => deleteCategoryService(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-categories"] }),
  });

  // Wishlist cards show the category title, so refresh them too.
  const updateCategory = useMutation({
    mutationKey: ["update-wishlist-category"],
    mutationFn: ({ id, data }: { id: number; data: CategoryData }) =>
      updateCategoryService(id, data),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wishlist-categories"] }),
        queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
      ]),
  });

  return { getCategories, createCategory, updateCategory, deleteCategory };
}
