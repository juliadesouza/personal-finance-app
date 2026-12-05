import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCategories as getCategoriesService,
  createCategory as createCategoryService,
  deleteCategory as deleteCategoryService,
} from "@/services/wishlist-service";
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

  return { getCategories, createCategory, deleteCategory };
}
