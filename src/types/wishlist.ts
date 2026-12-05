export type CategoryData = {
  title: string;
  color: string;
};

export type Category = {
  id: number;
  title: string;
  color: string;
};

export type Tag = {
  id: number;
  title: string;
};

export type TagData = {
  title: string;
};

export type WishlistPriority = "LOW" | "MEDIUM" | "HIGH";

export type WishlistItem = {
  id: number;
  title: string;
  price: number;
  /** Lowest price seen so far, or null if none recorded. */
  lowestPrice: number | null;
  imageUrl: string;
  priority: string;
  category: Category;
  tags: Tag[];
};

export type WishlistItemData = {
  title: string;
  price: number;
  lowestPrice: number | null;
  imageUrl: string;
  priority: string;
  categoryId: number;
  tagIds: number[];
};

export type WishlistItemsFilter = {
  categoryId?: number;
  priority?: string;
  search?: string;
  page?: number;
  limit?: number;
};

export type UpdateWishlistItem = {
  id: number;
  item: WishlistItemData;
};
