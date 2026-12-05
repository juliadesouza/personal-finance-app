import { useState, type ReactElement } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PencilIcon, PlusIcon } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Field, FieldGroup } from "@/components/ui/field";

export type SettingFormValues = {
  title: string;
  color?: string;
  /** Whole percent, 0–100. */
  percentage?: number;
};

const settingSchema = z.object({
  title: z.string().trim().min(3, "Title must have at least 3 characters"),
  color: z.string().optional(),
  percentage: z.coerce
    .number<string | number>()
    .int("Use a whole percentage")
    .min(0, "Percentage cannot be negative")
    .max(100, "Percentage cannot be above 100")
    .optional(),
});

type SettingFormInput = z.input<typeof settingSchema>;

interface SettingFormDialogProps {
  mode: "create" | "edit";
  /** What is being created or edited, in lower case, e.g. "payment method". */
  entityLabel: string;
  description: string;
  titlePlaceholder?: string;
  withColor?: boolean;
  withPercentage?: boolean;
  initialValues?: Partial<SettingFormValues>;
  /** Rejects to keep the dialog open, e.g. when the API returns an error. */
  onSubmit: (values: SettingFormValues) => Promise<void>;
}

const DEFAULT_COLOR = "#000000";

/**
 * Create or edit dialog for the settings lists (categories, payment methods,
 * expense types, wishlist categories and tags). Opens from its own button:
 * a "+" for create, a pencil for edit.
 */
export function SettingFormDialog({
  mode,
  entityLabel,
  description,
  titlePlaceholder,
  withColor = false,
  withPercentage = false,
  initialValues,
  onSubmit,
}: SettingFormDialogProps) {
  const [open, setOpen] = useState(false);

  const defaults: SettingFormInput = {
    title: initialValues?.title ?? "",
    ...(withColor && { color: initialValues?.color || DEFAULT_COLOR }),
    ...(withPercentage && { percentage: initialValues?.percentage ?? 0 }),
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SettingFormInput, unknown, SettingFormValues>({
    resolver: zodResolver(settingSchema),
    defaultValues: defaults,
  });

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    // Start from the current values each time, so an edit shows what is saved now.
    if (isOpen) reset(defaults);
  };

  const submit = async (values: SettingFormValues) => {
    try {
      await onSubmit(values);
      setOpen(false);
    } catch {
      // The caller has already shown the error; keep the dialog open to fix it.
    }
  };

  const isEdit = mode === "edit";
  const trigger: ReactElement = isEdit ? (
    <Button
      variant="ghost"
      className="cursor-pointer h-fit w-fit p-1"
      aria-label={`Edit ${entityLabel}`}
    >
      <PencilIcon className="size-4" />
    </Button>
  ) : (
    <Button
      variant="ghost"
      className="cursor-pointer"
      aria-label={`Add ${entityLabel}`}
    >
      <PlusIcon className="size-4" />
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit(submit)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-medium">
              {isEdit ? "Edit" : "Add"} {entityLabel}
            </DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <FieldGroup className="mt-8 flex flex-row items-center gap-2">
            {withColor && (
              <Field className="flex-1">
                <Label htmlFor="setting-color">Color</Label>
                <Input {...register("color")} id="setting-color" type="color" />
              </Field>
            )}
            <Field className="flex-5">
              <Label htmlFor="setting-title">Title</Label>
              <Input
                {...register("title")}
                id="setting-title"
                placeholder={titlePlaceholder}
                aria-invalid={!!errors.title}
              />
              {errors.title && (
                <p className="text-xs text-destructive">
                  {errors.title.message}
                </p>
              )}
            </Field>
            {withPercentage && (
              <Field className="flex-2">
                <Label htmlFor="setting-percentage">Share (%)</Label>
                <Input
                  {...register("percentage")}
                  id="setting-percentage"
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  aria-invalid={!!errors.percentage}
                />
                {errors.percentage && (
                  <p className="text-xs text-destructive">
                    {errors.percentage.message}
                  </p>
                )}
              </Field>
            )}
          </FieldGroup>

          <DialogFooter className="mt-4 flex items-center justify-between gap-2">
            <DialogClose
              render={
                <Button variant="outline" className="cursor-pointer flex-1">
                  Cancel
                </Button>
              }
            />
            <Button
              type="submit"
              className="cursor-pointer flex-1"
              disabled={isSubmitting}
            >
              {isEdit ? "Save" : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
