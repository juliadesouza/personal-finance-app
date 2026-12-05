import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "../ui/dialog";
import { FieldGroup, Field } from "../ui/field";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import z from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectPayment } from "./SelectPayment";
import { SelectCategory } from "./SelectCategory";
import { SelectType } from "./SelectType";
import { SelectKind } from "./SelectKind";
import { useEffect } from "react";
import { Button } from "../ui/button";
import { toast } from "../ui/toast";
import { useExpenses } from "@/hooks/use-expenses";
import { type ExpenseData, type ExpenseKind } from "@/types/expense";
import { formatDateForInput } from "@/utils/format";
import { Checkbox } from "../ui/checkbox";
import { Spinner } from "../ui/spinner";

interface EditExpenseModalProps {
  id: number;
  title: string;
  amount: number;
  date: string;
  categoryId: number;
  typeId: number;
  paymentMethodId: number;
  open: boolean;
  onOpenChange: () => void;
  isSimulation: boolean;
  kind: ExpenseKind;
}

const expenseSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  amount: z.preprocess((val) => {
    if (typeof val === "string") {
      return Number(val.replace(",", "."));
    }
    return val;
  }, z.number().positive("Amount must be greater than zero")),
  categoryId: z.coerce.number().positive("Select a category"),
  paymentMethodId: z.coerce.number().positive("Select a payment method"),
  typeId: z.coerce.number().positive("Select a type"),
  date: z.string().min(1, "Date is required"),
  isSimulation: z.boolean().default(false),
  kind: z.enum(["FIXED", "EXTRA"]).default("EXTRA"),
});

type ExpenseFormInput = z.input<typeof expenseSchema>;
type ExpenseSchema = z.output<typeof expenseSchema>;

export function EditExpenseModal({
  id,
  title,
  amount,
  date,
  categoryId,
  typeId,
  paymentMethodId,
  open,
  onOpenChange,
  isSimulation,
  kind,
}: EditExpenseModalProps) {
  const { register, control, reset, handleSubmit } = useForm<
    ExpenseFormInput,
    unknown,
    ExpenseSchema
  >({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      title,
      amount,
      categoryId,
      paymentMethodId,
      typeId,
      date: formatDateForInput(date),
      isSimulation,
      kind,
    },
  });

  const { updateExpense } = useExpenses();
  const isLoading = updateExpense?.isPending || false;

  useEffect(() => {
    if (open) {
      reset({
        title,
        amount,
        categoryId,
        paymentMethodId,
        typeId,
        date: formatDateForInput(date),
        isSimulation,
        kind,
      });
    }
  }, [
    open,
    title,
    amount,
    date,
    categoryId,
    paymentMethodId,
    typeId,
    reset,
    isSimulation,
    kind,
  ]);

  const handleEdit = (data: ExpenseSchema) => {
    updateExpense.mutate(
      { id, expense: data as ExpenseData },
      {
        onSuccess: () => {
          toast.add({
            type: "success",
            description: "Expense updated successfully.",
          });
          onOpenChange();
        },
        onError: () => {
          toast.add({
            type: "error",
            description: "Failed to update expense. Please try again.",
          });
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <form onSubmit={handleSubmit(handleEdit)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              Edit expense
            </DialogTitle>
            <DialogDescription className="mb-4">
              Update the details below to edit this expense.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...register("title")} />
            </Field>
            <div className="flex items-center gap-2">
              <Field>
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  {...register("amount")}
                />
              </Field>
              <Field>
                <Label htmlFor="payment-method">Payment Method</Label>
                <Controller
                  name="paymentMethodId"
                  control={control}
                  render={({ field }) => (
                    <SelectPayment
                      value={field.value ? String(field.value) : ""}
                      onChange={(value) => field.onChange(Number(value))}
                    />
                  )}
                />
              </Field>
            </div>
            <div className="flex items-center gap-2">
              <Field>
                <Label htmlFor="category">Category</Label>
                <Controller
                  name="categoryId"
                  control={control}
                  render={({ field }) => (
                    <SelectCategory
                      value={field.value ? String(field.value) : ""}
                      onChange={(value) => field.onChange(Number(value))}
                    />
                  )}
                />
              </Field>
              <Field>
                <Label htmlFor="type">Type</Label>
                <Controller
                  name="typeId"
                  control={control}
                  render={({ field }) => (
                    <SelectType
                      value={field.value ? String(field.value) : ""}
                      onChange={(value) => field.onChange(Number(value))}
                    />
                  )}
                />
              </Field>
            </div>

            <div className="flex items-center gap-2">
              <Field>
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" {...register("date")} />
              </Field>
              <Field>
                <Label htmlFor="kind">Kind</Label>
                <Controller
                  name="kind"
                  control={control}
                  render={({ field }) => (
                    <SelectKind
                      value={field.value ?? "EXTRA"}
                      onChange={field.onChange}
                    />
                  )}
                />
              </Field>
            </div>
            <Field orientation="horizontal">
              <Controller
                name="isSimulation"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    id="isSimulation"
                    checked={field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                  />
                )}
              />
              <Label htmlFor="isSimulation">This is a simulation</Label>
            </Field>
          </FieldGroup>
          <DialogFooter className="flex items-center justify-between gap-2 mt-4">
            <DialogClose
              render={
                <Button
                  variant="outline"
                  className="cursor-pointer flex-1"
                  disabled={isLoading}
                >
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              className="cursor-pointer flex-1"
              disabled={isLoading}
            >
              Confirm {isLoading && <Spinner data-icon="inline-start" />}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
