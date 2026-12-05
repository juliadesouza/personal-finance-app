import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field, FieldGroup } from "@/components/ui/field";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import type { TagData } from "@/types/wishlist";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export interface CreateWishlistCategoryModalProps {
  onAdd: (data: TagData) => Promise<void>;
}

const settingSchema = z.object({
  title: z.string().min(3, "Title must have at least 3 characters"),
});

type SettingSchema = z.infer<typeof settingSchema>;

const defaultValues: SettingSchema = {
  title: "",
};

export default function CreateWishlistCategoryModal({
  onAdd,
}: CreateWishlistCategoryModalProps) {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<SettingSchema>({
    resolver: zodResolver(settingSchema),
    defaultValues,
  });

  const handleAdd = async (data: SettingSchema) => {
    await onAdd(data);

    setOpen(false);
    reset(defaultValues);
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);

    if (!isOpen) {
      reset(defaultValues);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button variant="ghost" className="cursor-pointer">
            <PlusIcon className="size-4" />
          </Button>
        }
      />

      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit(handleAdd)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">Add tag</DialogTitle>
            <DialogDescription>
              Create reusable tags and keep them organized.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="mt-8 flex flex-row items-center gap-2">
            <Field className="flex-5">
              <Label htmlFor="title">Title</Label>
              <Input
                {...register("title")}
                id="title"
                placeholder="e.g. living-room"
              />
            </Field>
          </FieldGroup>

          <DialogFooter className="mt-4 flex items-center justify-between gap-2">
            <DialogClose
              render={
                <Button
                  variant="outline"
                  className="flex-1 cursor-pointer"
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              }
            />

            <Button
              type="submit"
              className="flex-1 cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating..." : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
