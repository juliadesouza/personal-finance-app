import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { CircleSmall, CreditCard, Trash } from "lucide-react";
import type { PaymentMethodData, PaymentMethod } from "@/types/expense";
import { useExpensePayments } from "@/hooks/use-expense-payments";
import CreatePaymentMethodModal from "./CreatePaymentMethodModal";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export function PaymentMethodsCard() {
  const { getPayments, createPayment, deletePayment } = useExpensePayments();

  const data = getPayments?.data ?? [];
  const isPending = getPayments?.isPending;

  const handleAdd = async (payment: PaymentMethodData) => {
    try {
      await createPayment.mutateAsync(payment);

      toast.add({
        type: "success",
        description: "Payment method created successfully.",
      });
    } catch {
      toast.add({
        type: "error",
        description: "Unable to create payment method.",
      });

      throw new Error("Unable to create payment method.");
    }
  };

  const handleDelete = (id: number) => {
    deletePayment.mutate(id, {
      onSuccess: () =>
        toast.add({
          type: "success",
          description: "Payment method deleted successfully.",
        }),
      onError: (error) =>
        toast.add({
          type: "error",
          description: getErrorMessage(error, "Unable to delete payment method."),
        }),
    });
  };

  return (
    <div className="flex flex-col border rounded-lg px-4 pt-4 pb-4">
      <div className="flex items-center justify-between gap-2 border-b pb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center bg-sidebar p-1.5 rounded-md">
            <CreditCard className="size-4.5 text-primary" />
          </div>
          <h2 className="text-md font-medium">Payment Methods</h2>
        </div>
        <CreatePaymentMethodModal onAdd={handleAdd} />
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
              {data.map(({ id, title: name, color }: PaymentMethod) => (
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

                  <TableCell className="text-end">
                    <Button
                      variant="ghost"
                      className="cursor-pointer h-fit w-fit p-1"
                      onClick={() => handleDelete(Number(id))}
                    >
                      <Trash className="size-4" />
                    </Button>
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
