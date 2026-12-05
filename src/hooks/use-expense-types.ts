import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getTypes as getTypesService,
  updateType as updateTypeService,
} from "@/services/expenses-service";
import type { TypeData } from "@/types/expense";
import { invalidateExpenseSettings } from "@/lib/invalidate-expense-settings";

export function useExpenseTypes() {
  const queryClient = useQueryClient();

  const getTypes = useQuery({
    queryKey: ["expense-types"],
    queryFn: getTypesService,
  });

  const updateType = useMutation({
    mutationKey: ["update-expense-type"],
    mutationFn: ({ id, data }: { id: number; data: TypeData }) =>
      updateTypeService(id, data),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["expense-types"] }),
        invalidateExpenseSettings(queryClient),
      ]),
  });

  return { getTypes, updateType };
}
