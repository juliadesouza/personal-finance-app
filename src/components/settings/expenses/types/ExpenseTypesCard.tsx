import { CircleSmall, Layers } from "lucide-react";
import { useExpenseTypes } from "@/hooks/use-expense-types";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import type { Type } from "@/types/expense";

export function ExpenseTypesCard() {
  const { getTypes } = useExpenseTypes();

  const data = getTypes?.data ?? [];
  const isPending = getTypes?.isPending;

  return (
    <div className="flex flex-col border rounded-lg px-4 pt-4 pb-4">
      <div className="flex items-center justify-between gap-2 border-b pb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center bg-sidebar p-1.5 rounded-md">
            <Layers className={"size-4.5 text-primary"} />
          </div>
          <h2 className="text-md font-medium">Expense Types</h2>
        </div>
      </div>
      {isPending && (
        <div className="flex flex-col gap-2 mt-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton className="h-6" key={idx} />
          ))}
        </div>
      )}
      {!isPending && (
        <div className="max-h-50 overflow-y-auto overflow-x-hidden mt-2">
          <Table>
            <TableBody>
              {data.map(({ id, title: name, color, percentage }: Type) => (
                <TableRow key={id} className="hover:bg-transparent">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <CircleSmall
                        fill={color}
                        color={color}
                        className="size-4"
                      />
                      <span>{name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-end font-medium">
                    {Number(percentage) * 100}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
