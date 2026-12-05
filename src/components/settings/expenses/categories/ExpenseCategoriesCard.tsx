import { Banknote } from "lucide-react";
import { useExpenseCategories } from "@/hooks/use-expense-categories";
import type { Category } from "@/types/expense";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { SettingFormDialog, type SettingFormValues } from "../../SettingFormDialog";
import { ColorLabel, SettingsListCard } from "../../SettingsListCard";
import { runWithToast } from "@/lib/run-with-toast";

const toData = ({ title, color }: SettingFormValues) => ({
  title,
  color: color ?? "#000000",
});

export function ExpenseCategoriesCard() {
  const { getCategories, createCategory, updateCategory, deleteCategory } =
    useExpenseCategories();

  const handleDelete = ({ id }: Category) =>
    deleteCategory.mutate(id, {
      onSuccess: () =>
        toast.add({ type: "success", description: "Category deleted successfully." }),
      onError: (error) =>
        toast.add({
          type: "error",
          description: getErrorMessage(error, "Unable to delete category."),
        }),
    });

  return (
    <SettingsListCard<Category>
      icon={<Banknote className="size-4.5 text-primary" />}
      heading="Expense Categories"
      items={getCategories.data ?? []}
      isPending={getCategories.isPending}
      isError={getCategories.isError}
      loadErrorMessage="Unable to load categories."
      headerAction={
        <SettingFormDialog
          mode="create"
          entityLabel="category"
          description="Create a category to organize your expenses."
          titlePlaceholder="e.g. Clothing"
          withColor
          onSubmit={(values) =>
            runWithToast(
              () => createCategory.mutateAsync(toData(values)),
              "Category created successfully.",
              "Unable to create category.",
            )
          }
        />
      }
      renderLabel={(category) => <ColorLabel {...category} />}
      renderActions={(category) => (
        <SettingFormDialog
          mode="edit"
          entityLabel="category"
          description="Expenses in this category will show the new name and color."
          withColor
          initialValues={category}
          onSubmit={(values) =>
            runWithToast(
              () => updateCategory.mutateAsync({ id: category.id, data: toData(values) }),
              "Category updated successfully.",
              "Unable to update category.",
            )
          }
        />
      )}
      onDelete={handleDelete}
    />
  );
}
