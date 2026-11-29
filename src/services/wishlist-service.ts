import type { CategoryData, TagData, WishlistItemData } from "@/types/wishlist";
import { api } from "./api";

export async function createWishlistItem(item: WishlistItemData) {
  const { data } = await api.post("/wishlist", {
    ...item,
  });
  return data;
}

export async function getCategories() {
  const { data } = await api.get("/wishlist/categories");
  return data;
}

export async function createCategory({ title, color }: CategoryData) {
  const { data } = await api.post("/wishlist/categories", {
    title,
    color,
  });
  return data;
}

export async function deleteCategory(id: number) {
  const { data } = await api.delete(`/wishlist/categories/${id}`);
  return data;
}

export async function getTags() {
  const { data } = await api.get("/wishlist/tags");
  return data;
}

export async function createTag({ title }: TagData) {
  const { data } = await api.post("/wishlist/tags", {
    title,
  });
  return data;
}

export async function deleteTag(id: number) {
  const { data } = await api.delete(`/wishlist/tags/${id}`);
  return data;
}
