import { useWishlistCategories } from "@/hooks/use-wishlist-categories";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { CircleSmall, ShoppingBag, Trash } from "lucide-react";
import type { CategoryData, Category } from "@/types/wishlist";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableRow, TableCell } from "@/components/ui/table";
import CreateWishlistCategoryModal from "./CreateWishlistCategoryModal";

export function WishlistCategoriesCard() {
  const { getCategories, createCategory, deleteCategory } =
    useWishlistCategories();

  const { isPending = false, isError = false } = getCategories;
  const categories = getCategories?.data || [];

  useEffect(() => {
    if (isError) {
      toast.add({
        type: "error",
        title: "Unable to load categories.",
      });
    }
  }, [isError]);

  const handleAdd = async (category: CategoryData) => {
    try {
      await createCategory.mutateAsync(category);

      toast.add({
        type: "success",
        description: "Category created successfully.",
      });
    } catch {
      toast.add({
        type: "error",
        description: "Unable to create category.",
      });

      throw new Error("Unable to create category.");
    }
  };

  const handleDelete = (id: number) => {
    deleteCategory.mutate(id, {
      onSuccess: () =>
        toast.add({
          type: "success",
          description: "Category deleted successfully.",
        }),
      onError: (error) =>
        toast.add({
          type: "error",
          description: getErrorMessage(error, "Unable to delete category."),
        }),
    });
  };

  return (
    <div className="flex flex-col border rounded-lg px-4 pt-4 pb-4">
      <div className="flex items-center justify-between gap-2 border-b pb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center bg-sidebar p-1.5 rounded-md">
            <ShoppingBag className={"size-4.5 text-primary"} />
          </div>
          <h2 className="text-md font-medium">Wishlist Categories</h2>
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
              {categories.map(({ id, title: name, color }: Category) => (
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
