import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCategories as getCategoriesService,
  createCategory as createCategoryService,
  deleteCategory as deleteCategoryService,
  updateCategory as updateCategoryService,
} from "@/services/expenses-service";
import { invalidateExpenseSettings } from "@/lib/invalidate-expense-settings";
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

  const updateCategory = useMutation({
    mutationKey: ["update-expense-category"],
    mutationFn: ({ id, data }: { id: number; data: CategoryData }) =>
      updateCategoryService(id, data),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["expense-categories"] }),
        invalidateExpenseSettings(queryClient),
      ]),
  });

  return { getCategories, createCategory, updateCategory, deleteCategory };
}
