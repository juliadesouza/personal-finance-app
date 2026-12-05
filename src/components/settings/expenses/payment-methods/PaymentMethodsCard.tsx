import { CreditCard } from "lucide-react";
import { useExpensePayments } from "@/hooks/use-expense-payments";
import type { PaymentMethod } from "@/types/expense";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { SettingFormDialog, type SettingFormValues } from "../../SettingFormDialog";
import { ColorLabel, SettingsListCard } from "../../SettingsListCard";
import { runWithToast } from "@/lib/run-with-toast";

const toData = ({ title, color }: SettingFormValues) => ({
  title,
  color: color ?? "#000000",
});

export function PaymentMethodsCard() {
  const { getPayments, createPayment, updatePayment, deletePayment } =
    useExpensePayments();

  const handleDelete = ({ id }: PaymentMethod) =>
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

  return (
    <SettingsListCard<PaymentMethod>
      icon={<CreditCard className="size-4.5 text-primary" />}
      heading="Payment Methods"
      items={getPayments.data ?? []}
      isPending={getPayments.isPending}
      isError={getPayments.isError}
      loadErrorMessage="Unable to load payment methods."
      headerAction={
        <SettingFormDialog
          mode="create"
          entityLabel="payment method"
          description="Create a payment method to track how you pay for your expenses."
          titlePlaceholder="e.g. Credit Card"
          withColor
          onSubmit={(values) =>
            runWithToast(
              () => createPayment.mutateAsync(toData(values)),
              "Payment method created successfully.",
              "Unable to create payment method.",
            )
          }
        />
      }
      renderLabel={(method) => <ColorLabel {...method} />}
      renderActions={(method) => (
        <SettingFormDialog
          mode="edit"
          entityLabel="payment method"
          description="Expenses paid this way will show the new name and color."
          withColor
          initialValues={method}
          onSubmit={(values) =>
            runWithToast(
              () => updatePayment.mutateAsync({ id: method.id, data: toData(values) }),
              "Payment method updated successfully.",
              "Unable to update payment method.",
            )
          }
        />
      )}
      onDelete={handleDelete}
    />
  );
}
