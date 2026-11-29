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

export type WishlistItemData = {
  title: string;
  price: number;
  imageUrl: string;
  priority: string;
  categoryId: number;
  tagIds: number[];
};
