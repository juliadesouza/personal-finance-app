import { Gift } from "lucide-react";
import { DetailedCard } from "./DetailedCard";
import { formatCurrency } from "@/utils/format";

interface DiscretionaryBudgetProps {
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
        You have <b className="font-semibold">{formatCurrency(remaining)}</b>{" "}
        available for free spending this month.
      </p>
    );
  }

  if (remaining === 0) {
    return (
      <p className="text-sm">
        You've used your entire free spending budget for this month.
      </p>
    );
  }

  return (
    <p className="text-sm">
      You've exceeded your free spending budget by{" "}
      <b className="font-semibold">{formatCurrency(Math.abs(remaining))}</b>.
    </p>
  );
};

export function LoadingDiscretionaryBudget() {
  return (
    <DetailedCard
      isLoading={true}
      amount={0}
      progress={0}
      target={0}
      title="Free budget"
      description="Target: x% of your monthly income"
      icon={<Gift className="text-muted-foreground size-5" />}
    />
  );
}
export function DiscretionaryBudget({
  spent = 0,
  target = 0,
  remaining = 0,
  progress = 0,
  budgetPercentage = 0,
}: DiscretionaryBudgetProps) {
  return (
    <DetailedCard
      title="Free budget"
      description={`Target: ${budgetPercentage}% of your monthly income`}
      amount={spent}
      target={target}
      progress={progress}
      message={<Message remaining={remaining} />}
      icon={<Gift className="text-muted-foreground size-5" />}
    />
  );
}
