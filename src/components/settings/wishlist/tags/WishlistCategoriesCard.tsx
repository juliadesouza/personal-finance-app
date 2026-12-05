import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { TagIcon, Trash } from "lucide-react";
import type { TagData, Tag } from "@/types/wishlist";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableRow, TableCell } from "@/components/ui/table";
import CreateWishlistCategoryModal from "./CreateWishlistTagModal";
import { useWishlistTags } from "@/hooks/use-wishlist-tags";

export function WishlistTagsCard() {
  const { getTags, createTag, deleteTag } = useWishlistTags();

  const { isPending = false, isError = false } = getTags;
  const tags = getTags?.data || [];

  useEffect(() => {
    if (isError) {
      toast.add({
        type: "error",
        title: "Unable to load tags.",
      });
    }
  }, [isError]);

  const handleAdd = async (tag: TagData) => {
    try {
      await createTag.mutateAsync(tag);

      toast.add({
        type: "success",
        description: "Tag created successfully.",
      });
    } catch {
      toast.add({
        type: "error",
        description: "Unable to create tag.",
      });

      throw new Error("Unable to create tag.");
    }
  };

  const handleDelete = (id: number) => {
    deleteTag.mutate(id, {
      onSuccess: () =>
        toast.add({
          type: "success",
          description: "Tag deleted successfully.",
        }),
      onError: (error) =>
        toast.add({
          type: "error",
          description: getErrorMessage(error, "Unable to delete tag."),
        }),
    });
  };

  return (
    <div className="flex flex-col border rounded-lg px-4 pt-4 pb-4">
      <div className="flex items-center justify-between gap-2 border-b pb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center bg-sidebar p-1.5 rounded-md">
            <TagIcon className={"size-4.5 text-primary"} />
          </div>
          <h2 className="text-md font-medium">Wishlist Tags</h2>
        </div>
        <CreateWishlistCategoryModal onAdd={handleAdd} />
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
              {tags.map(({ id, title: name }: Tag) => (
                <TableRow key={id} className="hover:bg-transparent">
                  <TableCell>
                    <div className="flex items-center">
                      #<span>{name}</span>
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
