import { ShoppingBag } from "lucide-react";
import { useWishlistCategories } from "@/hooks/use-wishlist-categories";
import type { Category } from "@/types/wishlist";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { SettingFormDialog, type SettingFormValues } from "../../SettingFormDialog";
import { ColorLabel, SettingsListCard } from "../../SettingsListCard";
import { runWithToast } from "@/lib/run-with-toast";

const toData = ({ title, color }: SettingFormValues) => ({
  title,
  color: color ?? "#000000",
});

export function WishlistCategoriesCard() {
  const { getCategories, createCategory, updateCategory, deleteCategory } =
    useWishlistCategories();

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
      icon={<ShoppingBag className="size-4.5 text-primary" />}
      heading="Wishlist Categories"
      items={getCategories.data ?? []}
      isPending={getCategories.isPending}
      isError={getCategories.isError}
      loadErrorMessage="Unable to load categories."
      headerAction={
        <SettingFormDialog
          mode="create"
          entityLabel="category"
          description="Create a category to organize your items."
          titlePlaceholder="e.g. Electronics"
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
          description="Items in this category will show the new name and color."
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
