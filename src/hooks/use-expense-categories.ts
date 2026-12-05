import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCategories as getCategoriesService,
  createCategory as createCategoryService,
  deleteCategory as deleteCategoryService,
} from "@/services/expenses-service";
import { type CategoryData } from "@/types/expense";

export function useExpenseCategories() {
  const queryClient = useQueryClient();

  const getCategories = useQuery({
    queryKey: ["expense-categories"],
    queryFn: getCategoriesService,
  });

  const createCategory = useMutation({
    mutationKey: ["create-expense-category"],
    mutationFn: (data: CategoryData) => createCategoryService(data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["expense-categories"] }),
  });

  const deleteCategory = useMutation({
    mutationKey: ["delete-expense-category"],
    mutationFn: (id: number) => deleteCategoryService(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["expense-categories"] }),
  });

  return { getCategories, createCategory, deleteCategory };
}
