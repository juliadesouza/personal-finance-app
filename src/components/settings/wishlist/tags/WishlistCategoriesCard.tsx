import { TagIcon } from "lucide-react";
import { useWishlistTags } from "@/hooks/use-wishlist-tags";
import type { Tag } from "@/types/wishlist";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { SettingFormDialog } from "../../SettingFormDialog";
import { SettingsListCard } from "../../SettingsListCard";
import { runWithToast } from "@/lib/run-with-toast";

export function WishlistTagsCard() {
  const { getTags, createTag, updateTag, deleteTag } = useWishlistTags();

  const handleDelete = ({ id }: Tag) =>
    deleteTag.mutate(id, {
      onSuccess: () =>
        toast.add({ type: "success", description: "Tag deleted successfully." }),
      onError: (error) =>
        toast.add({
          type: "error",
          description: getErrorMessage(error, "Unable to delete tag."),
        }),
    });

  return (
    <SettingsListCard<Tag>
      icon={<TagIcon className="size-4.5 text-primary" />}
      heading="Wishlist Tags"
      items={getTags.data ?? []}
      isPending={getTags.isPending}
      isError={getTags.isError}
      loadErrorMessage="Unable to load tags."
      headerAction={
        <SettingFormDialog
          mode="create"
          entityLabel="tag"
          description="Create a tag to label your wishlist items."
          titlePlaceholder="e.g. Gift"
          onSubmit={({ title }) =>
            runWithToast(
              () => createTag.mutateAsync({ title }),
              "Tag created successfully.",
              "Unable to create tag.",
            )
          }
        />
      }
      renderLabel={(tag) => <span>#{tag.title}</span>}
      renderActions={(tag) => (
        <SettingFormDialog
          mode="edit"
          entityLabel="tag"
          description="Items with this tag will show the new name."
          initialValues={tag}
          onSubmit={({ title }) =>
            runWithToast(
              () => updateTag.mutateAsync({ id: tag.id, data: { title } }),
              "Tag updated successfully.",
              "Unable to update tag.",
            )
          }
        />
      )}
      onDelete={handleDelete}
    />
  );
}
