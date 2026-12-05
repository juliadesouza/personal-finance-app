import { useQuery } from "@tanstack/react-query";
import { getTypes as getTypesService } from "@/services/expenses-service";

export function useExpenseTypes() {
  const getTypes = useQuery({
    queryKey: ["expense-types"],
    queryFn: getTypesService,
  });

  return { getTypes };
}
