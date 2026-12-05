import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getTags as getTagsService,
  createTag as createTagService,
  deleteTag as deleteTagService,
  updateTag as updateTagService,
} from "@/services/wishlist-service";
import { wishlistKeys } from "@/hooks/use-wishlist";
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

  // Wishlist cards show tag titles, so refresh them too.
  const updateTag = useMutation({
    mutationKey: ["update-wishlist-tag"],
    mutationFn: ({ id, data }: { id: number; data: TagData }) =>
      updateTagService(id, data),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wishlist-tags"] }),
        queryClient.invalidateQueries({ queryKey: wishlistKeys.all }),
      ]),
  });

  return { getTags, createTag, updateTag, deleteTag };
}
