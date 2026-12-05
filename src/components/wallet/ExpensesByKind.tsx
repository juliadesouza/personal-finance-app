import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SegmentsProgressBar } from "@/components/common/SegmentsProgressBar";
import type { ExpensesByKind as ExpensesByKindData } from "@/types/wallet";
import { formatCurrency } from "@/utils/format";

interface ExpensesByKindProps {
  data?: ExpensesByKindData;
  isLoading: boolean;
}

const KINDS = [
  {
    key: "fixed",
    label: "Fixed expenses",
    hint: "Recurring commitments such as rent and subscriptions",
    color: "var(--primary)",
  },
  {
    key: "extra",
    label: "Extra expenses",
    hint: "Everything else",
    color: "var(--warning)",
  },
] as const;

/** The month's spending split into fixed and extra expenses. */
export function ExpensesByKind({ data, isLoading }: ExpensesByKindProps) {
  const total = (data?.fixed.amount ?? 0) + (data?.extra.amount ?? 0);
  const hasNoData = !isLoading && total === 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-normal">Fixed vs extra</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-28 w-full" />
        ) : hasNoData ? (
          <p className="text-center text-muted-foreground">
            No expenses this month.
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {KINDS.map(({ key, label, hint, color }) => (
                <div key={key} className="flex flex-col gap-1">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: color }}
                      aria-hidden
                    />
                    {label}
                  </span>
                  <span className="text-2xl font-semibold tabular-nums">
                    {formatCurrency(data?.[key].amount ?? 0)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {data?.[key].percentage ?? 0}% of expenses · {hint}
                  </span>
                </div>
              ))}
            </div>
            <SegmentsProgressBar
              segments={KINDS.map(({ key, label, color }) => ({
                label,
                percentage: data?.[key].percentage ?? 0,
                color,
              }))}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
