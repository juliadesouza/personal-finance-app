import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field, FieldGroup } from "@/components/ui/field";
import { PlusIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { SelectPayment } from "./SelectPayment";
import { SelectCategory } from "./SelectCategory";
import { SelectType } from "./SelectType";
import { SelectKind } from "./SelectKind";
import { useExpenses } from "@/hooks/use-expenses";
import { toast } from "../ui/toast";
import z from "zod";
import { useForm, Controller } from "react-hook-form";
import type { ExpenseData } from "@/types/expense";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "../ui/checkbox";
import { Spinner } from "@/components/ui/spinner";

const expenseSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  amount: z.preprocess((val) => {
    if (typeof val === "string") {
      return Number(val.replace(",", "."));
    }
    return val;
  }, z.number().positive("Amount must be greater than zero")),
  date: z.string().min(1, "Date is required"),
  categoryId: z.coerce.number().positive("Select a category"),
  paymentMethodId: z.coerce.number().positive("Select a payment method"),
  typeId: z.coerce.number().positive("Select a type"),
  installments: z.coerce.number().int().min(1).max(12),
  isSimulation: z.boolean().default(false),
  kind: z.enum(["FIXED", "EXTRA"]).default("EXTRA"),
});

const defaultValues = {
  title: "",
  amount: undefined,
  date: "",
  categoryId: undefined,
  paymentMethodId: undefined,
  typeId: undefined,
  installments: 1,
  isSimulation: false,
  kind: "EXTRA" as const,
};

type ExpenseFormInput = z.input<typeof expenseSchema>;
type ExpenseSchema = z.output<typeof expenseSchema>;

export function CreateExpenseModal() {
  const [open, setOpen] = useState(false);

  const { register, handleSubmit, control, reset } = useForm<
    ExpenseFormInput,
    undefined,
    ExpenseSchema
  >({
    resolver: zodResolver(expenseSchema),
    defaultValues,
  });

  const { createExpense } = useExpenses();

  const isLoading = createExpense?.isPending || false;

  const handleOpenChange = () => {
    setOpen((curr) => !curr);
    reset(defaultValues);
  };

  const handleAdd = (data: ExpenseSchema) => {
    createExpense.mutate(data as ExpenseData, {
      onSuccess: () => {
        toast.add({
          type: "success",
          description: "Your expense has been added successfully.",
        });
        setOpen(false);
      },
      onError: () => {
        toast.add({
          type: "error",
          description: "We couldn't add your expense. Please try again.",
        });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button className="cursor-pointer">
            <PlusIcon /> Add Expense
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <form onSubmit={handleSubmit(handleAdd)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              New expense
            </DialogTitle>
            <DialogDescription>
              Add the details below to keep your spending organized.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="mt-8 mb-8">
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g. Restaurant"
                {...register("title")}
              />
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
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" {...register("date")} />
              </Field>
            </div>
            <div className="flex items-center gap-2">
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
              <Field>
                <Label htmlFor="installments">Installments</Label>
                <Controller
                  name="installments"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={String(field.value)}
                      onValueChange={(value) => {
                        if (value !== null) {
                          field.onChange(Number(value));
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, index) => (
                          <SelectItem
                            key={`installments-${index + 1}`}
                            value={String(index + 1)}
                          >
                            {index + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
            <Field>
              <Label htmlFor="kind">Kind</Label>
              <Controller
                name="kind"
                control={control}
                render={({ field }) => (
                  <SelectKind value={field.value ?? "EXTRA"} onChange={field.onChange} />
                )}
              />
            </Field>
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
          <DialogFooter className="flex items-center justify-between gap-2">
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
