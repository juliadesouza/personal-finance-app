import { useWishlistTags } from "@/hooks/use-wishlist-tags";
import type { Tag, TagData } from "@/types/wishlist";
import { Input } from "../ui/input";
import { useState } from "react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

const MAX_SELECTED_TAGS = 5;
const MAX_VISIBLE_TAGS = 10;

interface TagItemProps {
  text: string;
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

function TagItem({ text, selected, onSelect, disabled }: TagItemProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
      className={`
        border rounded-md px-2 py-1 w-fit text-xs
        transition-colors
        ${selected ? "border-black" : ""}
        ${
          disabled
            ? "opacity-40 cursor-not-allowed"
            : "cursor-pointer hover:border-black"
        }
      `}
    >
      # {text}
    </button>
  );
}

interface SelectTagsProps {
  value: number[];
  onChange: (value: number[]) => void;
}

export function SelectTags({ value, onChange }: SelectTagsProps) {
  const [filter, setFilter] = useState("");

  const { getTags, createTag } = useWishlistTags();

  const tags = getTags?.data;
  const isLoadingGet = getTags?.isPending;
  const isLoadingCreate = createTag?.isPending;

  const selectedTags = new Set(value);
  const filteredTags = (tags ?? []).filter((tag: Tag) =>
    tag.title.toLowerCase().includes(filter.trim().toLowerCase()),
  );

  const selectedTagsList = filteredTags.filter((tag: Tag) =>
    selectedTags.has(tag.id),
  );

  const visibleTags = [
    ...selectedTagsList,
    ...filteredTags.filter((tag: Tag) => !selectedTags.has(tag.id)),
  ].slice(0, MAX_VISIBLE_TAGS);

  const handleSelectTag = (id: number) => {
    const next = new Set(value);

    if (next.has(id)) {
      next.delete(id);
    } else {
      if (next.size >= 5) return;

      next.add(id);
    }

    onChange(Array.from(next));
  };

  const handleCreateTag = () => {
    const normalizedFilter = filter.trim();

    if (!normalizedFilter || isLoadingCreate) return;

    createTag.mutate({ title: normalizedFilter } as TagData, {
      onSuccess: (createdTag: Tag) => {
        onChange([...value, createdTag.id]);
        setFilter("");
      },
      onError: () => {
        toast.add({
          type: "error",
          description: "Failed to create tag. Please try again.",
        });
      },
    });
  };

  return (
    <div className="border rounded-md p-3 flex flex-col gap-3">
      <div className="flex gap-4">
        <Input
          value={filter}
          placeholder="Search or create a tag..."
          onChange={(e) => setFilter(e.target.value)}
        />
        {!isLoadingGet && filter.length > 0 && filteredTags.length === 0 && (
          <Button
            variant="link"
            className="cursor-pointer"
            onClick={handleCreateTag}
            disabled={isLoadingCreate}
          >
            Create {isLoadingCreate && <Spinner data-icon="inline-start" />}
          </Button>
        )}
      </div>
      {isLoadingGet && <span>Carregando tags...</span>}
      {!isLoadingGet && filteredTags.length === 0 && (
        <span className="text-xs text-muted-foreground">
          {filter.trim()
            ? "No tags found. Create a new one."
            : "No tags available."}
        </span>
      )}

      <div className="flex flex-wrap gap-2">
        {visibleTags.map((tag) => (
          <TagItem
            key={tag.id}
            text={tag.title}
            selected={selectedTags.has(tag.id)}
            disabled={
              !selectedTags.has(tag.id) &&
              selectedTags.size >= MAX_SELECTED_TAGS
            }
            onSelect={() => handleSelectTag(tag.id)}
          />
        ))}
      </div>
      <span className="text-xs text-muted-foreground ml-auto">
        {selectedTags.size}/{MAX_SELECTED_TAGS} selected
      </span>
    </div>
  );
}
