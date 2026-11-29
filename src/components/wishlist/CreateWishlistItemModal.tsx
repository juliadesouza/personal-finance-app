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
import { useWishlist } from "@/hooks/use-wishlist";
import { toast } from "../ui/toast";
import z from "zod";
import { useForm, Controller } from "react-hook-form";
import type { WishlistItemData } from "@/types/wishlist";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";
import { SelectCategory } from "./SelectCategory";
import { SelectTags } from "./SelectTags";

const wishlistItemSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  price: z.preprocess(
    (val) => (typeof val === "string" ? Number(val.replace(",", ".")) : val),
    z
      .number()
      .positive("Price must be greater than zero")
      .refine(
        (n) => Math.round(n * 100) / 100 === n,
        "Use at most 2 decimal places",
      ),
  ),
  imageUrl: z
    .string()
    .trim()
    .optional()
    .or(z.literal("").transform(() => undefined)),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  categoryId: z.coerce.number().int().positive("Select a category"),
  tagIds: z.array(z.coerce.number().int().positive()),
});

const defaultValues = {
  title: "",
  price: undefined,
  imageUrl: "",
  priority: "MEDIUM" as const,
  categoryId: undefined,
  tagIds: [] as number[],
};

type WishlistItemFormInput = z.input<typeof wishlistItemSchema>;
type WishlistItemSchema = z.output<typeof wishlistItemSchema>;

export function CreateWishlistItemModal() {
  const [open, setOpen] = useState(false);

  const { register, handleSubmit, control, reset } = useForm<
    WishlistItemFormInput,
    undefined,
    WishlistItemSchema
  >({
    resolver: zodResolver(wishlistItemSchema),
    defaultValues,
  });

  const { createWishlistItem } = useWishlist();

  const isLoading = createWishlistItem?.isPending || false;

  const handleOpenChange = () => {
    setOpen((curr) => !curr);
    reset(defaultValues);
  };

  const handleAdd = (data: WishlistItemSchema) => {
    createWishlistItem.mutate(data as WishlistItemData, {
      onSuccess: () => {
        toast.add({
          type: "success",
          description: "Your item has been added successfully.",
        });
        setOpen(false);
      },
      onError: () => {
        toast.add({
          type: "error",
          description: "We couldn't add your item. Please try again.",
        });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button className="cursor-pointer">
            <PlusIcon /> Add Item
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <form onSubmit={handleSubmit(handleAdd)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              Add wishlist item
            </DialogTitle>
            <DialogDescription>
              Save a product you want to plan for.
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
                <Label htmlFor="price">Price</Label>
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
