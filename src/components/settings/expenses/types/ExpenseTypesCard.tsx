import { Layers } from "lucide-react";
import { useExpenseTypes } from "@/hooks/use-expense-types";
import type { Type } from "@/types/expense";
import { SettingFormDialog } from "../../SettingFormDialog";
import { ColorLabel, SettingsListCard } from "../../SettingsListCard";
import { runWithToast } from "@/lib/run-with-toast";

// Matches the API's savings target (30% of income).
const SAVINGS_SHARE = 30;

const toPercent = (fraction: number) => Math.round(Number(fraction) * 100);

/**
 * Expense types are shared by every user; edits here are saved as this
 * user's own title, colour and share, and do not affect anyone else.
 */
export function ExpenseTypesCard() {
  const { getTypes, updateType } = useExpenseTypes();
  const types: Type[] = getTypes.data ?? [];
  return (
    <SettingsListCard<Type>
      icon={<Layers className="size-4.5 text-primary" />}
      heading="Expense Types"
      items={types}
      isPending={getTypes.isPending}
      isError={getTypes.isError}
      loadErrorMessage="Unable to load expense types."
      renderLabel={(type) => <ColorLabel {...type} />}
      renderDetails={(type) => `${toPercent(type.percentage)}%`}
      renderActions={(type) => (
        <SettingFormDialog
          mode="edit"
          entityLabel="expense type"
          description={`Together the types can use up to ${100 - SAVINGS_SHARE}%, because ${SAVINGS_SHARE}% is reserved for savings.`}
          withColor
          withPercentage
          initialValues={{ ...type, percentage: toPercent(type.percentage) }}
          onSubmit={({ title, color, percentage = 0 }) =>
            runWithToast(
              () =>
                updateType.mutateAsync({
                  id: type.id,
                  data: {
                    title,
                    color: color ?? type.color,
                    percentage: percentage / 100,
                  },
                }),
              "Expense type updated successfully.",
              "Unable to update expense type.",
            )
          }
        />
      )}
    />
  );
}
