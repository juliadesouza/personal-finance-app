import { useEffect, type ReactNode } from "react";
import { Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";

interface SettingsListCardProps<T extends { id: number }> {
  icon: ReactNode;
  heading: string;
  items: T[];
  isPending: boolean;
  isError?: boolean;
  loadErrorMessage: string;
  /** Usually the "+" create dialog. */
  headerAction?: ReactNode;
  renderLabel: (item: T) => ReactNode;
  /** Extra cells between the label and the actions, e.g. a percentage. */
  renderDetails?: (item: T) => ReactNode;
  /** Usually the edit dialog. The delete button is added after it. */
  renderActions?: (item: T) => ReactNode;
  onDelete?: (item: T) => void;
  footer?: ReactNode;
}

/** The bordered list used by every card on the Settings page. */
export function SettingsListCard<T extends { id: number }>({
  icon,
  heading,
  items,
  isPending,
  isError = false,
  loadErrorMessage,
  headerAction,
  renderLabel,
  renderDetails,
  renderActions,
  onDelete,
  footer,
}: SettingsListCardProps<T>) {
  useEffect(() => {
    if (isError) toast.add({ type: "error", title: loadErrorMessage });
  }, [isError, loadErrorMessage]);

  return (
    <div className="flex flex-col border rounded-lg px-4 pt-4 pb-4">
      <div className="flex items-center justify-between gap-2 border-b pb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center bg-sidebar p-1.5 rounded-md">
            {icon}
          </div>
          <h2 className="text-md font-medium">{heading}</h2>
        </div>
        {headerAction}
      </div>

      {isPending ? (
        <div className="flex flex-col gap-2 mt-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton className="h-6" key={idx} />
          ))}
        </div>
      ) : (
        <div className="max-h-50 overflow-y-auto overflow-x-hidden mt-2">
          <Table>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id} className="hover:bg-transparent">
                  <TableCell>{renderLabel(item)}</TableCell>
                  {renderDetails && (
                    <TableCell className="text-end font-medium">
                      {renderDetails(item)}
                    </TableCell>
                  )}
                  <TableCell className="w-0 text-end">
                    <div className="flex items-center justify-end gap-1">
                      {renderActions?.(item)}
                      {onDelete && (
                        <Button
                          variant="ghost"
                          className="cursor-pointer h-fit w-fit p-1"
                          aria-label="Delete"
                          onClick={() => onDelete(item)}
                        >
                          <Trash className="size-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {footer}
    </div>
  );
}

/** A colour dot followed by the item's title. */
export function ColorLabel({ title, color }: { title: string; color?: string | null }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="size-3 shrink-0 rounded-full border"
        style={{ backgroundColor: color ?? "transparent" }}
        aria-hidden
      />
      <span>{title}</span>
    </div>
  );
}
