import PageHeader from "@/components/common/PageHeader";
import { useWishlist } from "@/hooks/use-wishlist";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Tag, WishlistItem, WishlistPriority } from "@/types/wishlist";
import { cn } from "@/lib/utils";
import { ALL, formatCurrency } from "@/utils/format";
import { WishlistFilter } from "@/components/wishlist/WishlistFilter";
import { useState } from "react";
import useDebouncedValue from "@/hooks/use-debounced-value";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontalIcon } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { EditWishlistItemModal } from "@/components/wishlist/EditWishlistItemModal";
import { TablePagination } from "@/components/common/TablePagination";
import { WishlistImage } from "@/components/wishlist/WishlistImage";

type Priority = WishlistItem["priority"];

const priorityLabels: Record<Priority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
};

const priorityStyles: Record<Priority, string> = {
  LOW: "bg-green-50 text-green-700",
  MEDIUM: "bg-yellow-50 text-yellow-700",
  HIGH: "bg-red-50 text-red-700",
};

/** The lowest price seen, and how far below the regular price it is. */
function LowestPrice({
  price,
  lowestPrice,
}: Pick<WishlistItem, "price" | "lowestPrice">) {
  if (lowestPrice === null || lowestPrice === undefined) return null;

  const regular = Number(price);
  const lowest = Number(lowestPrice);
  const discount = regular > 0 ? Math.round((1 - lowest / regular) * 100) : 0;

  return (
    <p className="mb-2 text-xs text-muted-foreground">
      Lowest found:{" "}
      <span className="font-medium text-foreground">
        {formatCurrency(lowest)}
      </span>
      {discount > 0 && (
        <span className="ml-1 font-medium text-green-700">−{discount}%</span>
      )}
    </p>
  );
}

export default function Wishlist() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(ALL);
  const [selectedPriority, setSelectedPriority] = useState(ALL);
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState<WishlistItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearch = useDebouncedValue(search.trim());

  const { getWishlistItems, deleteWishlistItem } = useWishlist({
    page: currentPage,
    limit: 10,
    ...(debouncedSearch && { search: debouncedSearch }),
    categoryId:
      selectedCategoryId === ALL ? undefined : Number(selectedCategoryId),
    priority: selectedPriority === ALL ? undefined : selectedPriority,
  });
  const items = getWishlistItems?.data?.data ?? [];
  const pagination = getWishlistItems?.data?.meta;
  const isLoading = getWishlistItems?.isPending;

  const handleDelete = (id: number, title: string) => {
    deleteWishlistItem.mutate(id, {
      onSuccess: () =>
        toast.add({
          type: "success",
          description: `Item "${title}" deleted successfully.`,
        }),
      onError: () =>
        toast.add({
          type: "error",
          description: "Couldn't delete item. Please try again.",
        }),
    });
  };

  return (
    <section className="w-full">
      <PageHeader
        title="Wishlist"
        description="Keep your future purchases organized and intentional."
      />

      <main>
        <WishlistFilter
          search={search}
          selectedCategoryId={selectedCategoryId}
          selectedPriority={selectedPriority}
          onSearchChange={setSearch}
          onChangeCategory={setSelectedCategoryId}
          onChangePriority={setSelectedPriority}
        />
        {isLoading && (
          <p className="mt-16 text-center text-muted-foreground">
            Loading your wishlist...
          </p>
        )}
        {!isLoading && items.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">
            Your wishlist is empty. Start adding products you'd love to buy and
            keep track of the things you want.
          </p>
        )}
        <div className="grid grid-cols-5 gap-5">
          {!isLoading &&
            items?.length > 0 &&
            items?.map((item: WishlistItem) => (
              <Card key={item.id} className="bg-white overflow-hidden pt-0">
                <div className="h-40 bg-gray-50 relative">
                  <WishlistImage src={item.imageUrl} alt={item.title} />
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 cursor-pointer absolute top-2 right-2"
                        >
                          <MoreHorizontalIcon />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      }
                    />
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={() => setEditingItem(item)}
                      >
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="cursor-pointer"
                        variant="destructive"
                        onClick={() => handleDelete(item.id, item.title)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardHeader>
                  <CardDescription className="flex items-center justify-between text-xs">
                    <span>{item.category.title}</span>
                    <span
                      className={cn(
                        "px-2 py-1 rounded-full font-medium",
                        priorityStyles[item.priority],
                      )}
                    >
                      {priorityLabels[item.priority]}
                    </span>
                  </CardDescription>
                  <CardTitle className="text-sm font-semibold">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-base font-semibold">
                    {formatCurrency(item.price) ?? 0}
                  </span>
                  <LowestPrice price={item.price} lowestPrice={item.lowestPrice} />
                  <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    {item.tags.map((tag: Tag) => (
                      <span
                        key={tag.id}
                        className="bg-gray-100 p-1 rounded-sm whitespace-nowrap"
                      >
                        #{tag.title}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
        {!isLoading && (
          <TablePagination
            page={currentPage}
            total={pagination?.total}
            totalPages={pagination?.totalPages}
            onPageChange={setCurrentPage}
            pageSize={pagination?.pageSize}
          />
        )}
        {editingItem && (
          <EditWishlistItemModal
            key={editingItem.id}
            id={editingItem.id}
            title={editingItem.title}
            price={editingItem.price}
            lowestPrice={editingItem.lowestPrice}
            categoryId={editingItem.category.id}
            priority={editingItem.priority as WishlistPriority}
            tagIds={editingItem.tags.map((tag) => tag.id)}
            imageUrl={editingItem.imageUrl}
            open
            onOpenChange={() => setEditingItem(null)}
          />
        )}
      </main>
    </section>
  );
}
