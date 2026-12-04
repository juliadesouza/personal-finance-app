import { GraduationCap } from "lucide-react";
import { DetailedCard } from "./DetailedCard";
import { formatCurrency } from "@/utils/format";

interface EducationBudgetProps {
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
        for education expenses this month.
      </p>
    );
  }

  if (remaining === 0) {
    return (
      <p className="text-sm">
        You've used your entire education budget for this month.
      </p>
    );
  }

  return (
    <p className="text-sm">
      You've exceeded your education budget by{" "}
      <b className="font-semibold">{formatCurrency(Math.abs(remaining))}</b>{" "}
      this month.
    </p>
  );
};

export function LoadingEducationBudget() {
  return (
    <DetailedCard
      isLoading={true}
      amount={0}
      progress={0}
      target={0}
      title="Education budget"
      description="Target: x% of your monthly income"
      icon={<GraduationCap className="text-muted-foreground size-5" />}
    />
  );
}
export function EducationBudget({
  spent = 0,
  target = 0,
  remaining = 0,
  progress = 0,
  budgetPercentage = 0,
}: EducationBudgetProps) {
  return (
    <DetailedCard
      title="Education budget"
      description={`Target: ${budgetPercentage}% of your monthly income`}
      amount={spent}
      target={target}
      progress={progress}
      message={<Message remaining={remaining} />}
      icon={<GraduationCap className="text-muted-foreground size-5" />}
    />
  );
}
