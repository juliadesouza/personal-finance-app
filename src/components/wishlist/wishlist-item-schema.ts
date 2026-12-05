import { z } from "zod";

const toNumber = (val: unknown) =>
  typeof val === "string" ? Number(val.replace(",", ".")) : val;

const hasTwoDecimals = (n: number) => Math.round(n * 100) / 100 === n;

/** Shared by the create and edit wishlist item forms. */
export const wishlistItemSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required"),
    price: z.preprocess(
      toNumber,
      z
        .number()
        .positive("Price must be greater than zero")
        .refine(hasTwoDecimals, "Use at most 2 decimal places"),
    ),
    // Optional: an empty input means no lowest price recorded yet.
    lowestPrice: z.preprocess(
      (val) => (val === "" || val == null ? null : toNumber(val)),
      z
        .number()
        .positive("Lowest price must be greater than zero")
        .refine(hasTwoDecimals, "Use at most 2 decimal places")
        .nullable(),
    ),
    imageUrl: z
      .string()
      .trim()
      .optional()
      .or(z.literal("").transform(() => undefined)),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
    categoryId: z.coerce.number().int().positive("Select a category"),
    tagIds: z.array(z.coerce.number().int().positive()),
  })
  .refine(
    ({ price, lowestPrice }) => lowestPrice === null || lowestPrice <= price,
    {
      path: ["lowestPrice"],
      message: "The lowest price can't be higher than the regular price",
    },
  );

export type WishlistItemFormInput = z.input<typeof wishlistItemSchema>;
export type WishlistItemSchema = z.output<typeof wishlistItemSchema>;
