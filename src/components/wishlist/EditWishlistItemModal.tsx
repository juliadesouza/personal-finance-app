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
import { useEffect } from "react";
import { useWishlist } from "@/hooks/use-wishlist";
import { toast } from "../ui/toast";
import { useForm, Controller } from "react-hook-form";
import type { WishlistItemData, WishlistPriority } from "@/types/wishlist";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";
import { SelectCategory } from "./SelectCategory";
import { SelectTags } from "./SelectTags";
import {
  wishlistItemSchema,
  type WishlistItemFormInput,
  type WishlistItemSchema,
} from "./wishlist-item-schema";



interface EditWishlistItemModalProps {
  id: number;
  title: string;
  price: number;
  lowestPrice: number | null;
  imageUrl: string;
  categoryId: number;
  priority: WishlistPriority;
  tagIds: number[];
  open: boolean;
  onOpenChange: () => void;
}

export function EditWishlistItemModal({
  id,
  title,
  price,
  lowestPrice,
  imageUrl,
  priority,
  categoryId,
  tagIds,
  open,
  onOpenChange,
}: EditWishlistItemModalProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<
    WishlistItemFormInput,
    undefined,
    WishlistItemSchema
  >({
    resolver: zodResolver(wishlistItemSchema),
    defaultValues: {
      title,
      price,
      lowestPrice: lowestPrice ?? "",
      imageUrl,
      priority,
      categoryId,
      tagIds,
    },
  });

  const { updateWishlistItem } = useWishlist();
  const isLoading = updateWishlistItem?.isPending || false;

  useEffect(() => {
    if (open) {
      reset({
        title,
        price,
        lowestPrice: lowestPrice ?? "",
        categoryId,
        priority,
        tagIds,
        imageUrl,
      });
    }
  }, [
    title,
    price,
    lowestPrice,
    categoryId,
    priority,
    tagIds,
    imageUrl,
    open,
    reset,
  ]);

  const handleEdit = (data: WishlistItemSchema) => {
    updateWishlistItem.mutate(
      { id, item: data as WishlistItemData },
      {
        onSuccess: () => {
          toast.add({
            type: "success",
            description: "Item updated successfully.",
          });
          onOpenChange();
        },
        onError: () => {
          toast.add({
            type: "error",
            description: "Failed to update item. Please try again.",
          });
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          <Button className="cursor-pointer">
            <PlusIcon /> Add Item
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <form onSubmit={handleSubmit(handleEdit)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              Edit wishlist item
            </DialogTitle>
            <DialogDescription>
              Update the details of this item in your wishlist.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="mt-8 mb-8">
            <Field>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="e.g. Kindle Paperwhite"
                {...register("title")}
              />
            </Field>
            <div className="flex items-center gap-2">
              <Field>
                <Label htmlFor="price">Regular price</Label>
                <Input
                  id="price"
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  {...register("price")}
                />
              </Field>
              <Field>
                <Label htmlFor="priority">Priority</Label>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="priority" className="w-full">
                        <SelectValue placeholder="Select priority">
                          {field.value.charAt(0).toUpperCase() +
                            field.value.slice(1).toLowerCase()}
                        </SelectValue>
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="MEDIUM">Medium</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
            </div>
            <Field>
              <Label htmlFor="lowestPrice">Lowest price found</Label>
              <Input
                id="lowestPrice"
                placeholder="Optional"
                type="number"
                step="0.01"
                aria-invalid={!!errors.lowestPrice}
                {...register("lowestPrice")}
              />
              {errors.lowestPrice && (
                <p className="text-xs text-destructive">
                  {errors.lowestPrice.message}
                </p>
              )}
            </Field>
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
              <Label htmlFor="tags">Tags</Label>
              <Controller
                name="tagIds"
                control={control}
                render={({ field }) => (
                  <SelectTags
                    value={field.value as number[]}
                    onChange={field.onChange}
                  />
                )}
              />
            </Field>
            <Field>
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input
                id="imageUrl"
                placeholder="e.g. https://image.png"
                {...register("imageUrl")}
              />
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
