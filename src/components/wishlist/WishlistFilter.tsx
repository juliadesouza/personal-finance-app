import { useWishlistCategories } from "@/hooks/use-wishlist-categories";
import { CreateWishlistItemModal } from "./CreateWishlistItemModal";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "../ui/select";

import type { Category } from "@/types/wishlist";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { SearchIcon } from "lucide-react";
import { ALL } from "@/utils/format";

interface WishlistFilterProps {
  search: string;
  selectedCategoryId: string;
  selectedPriority: string;
  onSearchChange: (params: string) => void;
  onChangeCategory: (params: string) => void;
  onChangePriority: (params: string) => void;
}

export function WishlistFilter({
  search,
  selectedCategoryId,
  selectedPriority,
  onSearchChange,
  onChangeCategory,
  onChangePriority,
}: WishlistFilterProps) {
  const { getCategories } = useWishlistCategories();

  const categories = getCategories.data ?? [];

  const selectedCategory = categories?.find(
    (item: Category) => String(item.id) === String(selectedCategoryId),
  );

  const handleCategoryChange = (newValue: string | null) => {
    if (newValue !== null) {
      onChangeCategory(newValue);
    }
  };

  const handlePriorityChange = (newValue: string | null) => {
    if (newValue !== null) {
      onChangePriority(newValue);
    }
  };

  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-2 flex-1 mr-2">
        <Select value={selectedCategoryId} onValueChange={handleCategoryChange}>
          <SelectTrigger className="min-w-45">
            <SelectValue placeholder="All categories">
              {selectedCategory?.title ?? "All categories"}
            </SelectValue>
          </SelectTrigger>

          <SelectContent>
            <SelectItem value={ALL}>All categories</SelectItem>

            {categories.map((category: Category) => (
              <SelectItem key={category.id} value={String(category.id)}>
                {category.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedPriority} onValueChange={handlePriorityChange}>
          <SelectTrigger className="min-w-45">
            <SelectValue placeholder="All priorities">
              {!selectedPriority || selectedPriority === ALL
                ? "All priorities"
                : selectedPriority.charAt(0).toUpperCase() +
                  selectedPriority.slice(1).toLowerCase()}
            </SelectValue>
          </SelectTrigger>

          <SelectContent>
            <SelectItem value={ALL}>All priorities</SelectItem>
            <SelectItem value="LOW">Low</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="HIGH">High</SelectItem>
          </SelectContent>
        </Select>

        <InputGroup className="flex-1">
          <InputGroupInput
            placeholder="Search items by title or tags..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>

        <CreateWishlistItemModal />
      </div>
    </div>
  );
}
