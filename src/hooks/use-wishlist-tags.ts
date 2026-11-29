import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getTags as getTagsService,
  createTag as createTagService,
  deleteTag as deleteTagService,
} from "@/services/wishlist-service";
import { type TagData } from "@/types/wishlist";

export function useWishlistTags() {
  const queryClient = useQueryClient();

  const getTags = useQuery({
    queryKey: ["wishlist-tags"],
    queryFn: getTagsService,
  });

  const createTag = useMutation({
    mutationKey: ["create-wishlist-tag"],
    mutationFn: (data: TagData) => createTagService(data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-tags"] }),
  });

  const deleteTag = useMutation({
    mutationKey: ["delete-wishlist-tag"],
    mutationFn: (id: number) => deleteTagService(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-tags"] }),
  });

  return { getTags, createTag, deleteTag };
}
