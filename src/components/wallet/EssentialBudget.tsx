import { House } from "lucide-react";
import { DetailedCard } from "./DetailedCard";
import { formatCurrency } from "@/utils/format";

interface EssentialBudgetProps {
  spent: number;
  target: number;
  remaining: number;
  progress: number;
  budgetPercentage: number;
}

interface MessageProps {
  remaining: number;
}

const Message = ({ remaining }: MessageProps) => {
  if (remaining > 0) {
    return (
      <p className="text-sm">
        You still have{" "}
        <b className="font-semibold">{formatCurrency(remaining)}</b> available
        for essential expenses this month.
      </p>
    );
  }

  if (remaining === 0) {
    return (
      <p className="text-sm">
        You've used your entire essentials budget for this month.
      </p>
    );
  }

  return (
    <p className="text-sm">
      You've exceeded your essentials budget by{" "}
      <b className="font-semibold">{formatCurrency(Math.abs(remaining))}</b>.
    </p>
  );
};

export function LoadingEssentialBudget() {
  return (
    <DetailedCard
      isLoading={true}
      amount={0}
      progress={0}
      target={0}
      title="Essential budget"
      description="Target: x% of your monthly income"
      icon={<House className="text-muted-foreground size-5" />}
    />
  );
}
export function EssentialBudget({
  spent = 0,
  target = 0,
  remaining = 0,
  progress = 0,
  budgetPercentage = 0,
}: EssentialBudgetProps) {
  return (
    <DetailedCard
      title="Essential budget"
      description={`Target: ${budgetPercentage}% of your monthly income`}
      amount={spent}
      target={target}
      progress={progress}
      message={<Message remaining={remaining} />}
      icon={<House className="text-muted-foreground size-5" />}
    />
  );
}
