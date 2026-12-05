import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EXPENSE_KIND_LABELS, type ExpenseKind } from "@/types/expense";

interface SelectKindProps {
  value: ExpenseKind;
  onChange: (value: ExpenseKind) => void;
}

const KINDS = Object.keys(EXPENSE_KIND_LABELS) as ExpenseKind[];

/** Fixed (recurring commitments such as rent) or Extra (everything else). */
export function SelectKind({ value, onChange }: SelectKindProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (next) onChange(next as ExpenseKind);
      }}
    >
      <SelectTrigger id="kind" className="w-full">
        <SelectValue>{EXPENSE_KIND_LABELS[value]}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {KINDS.map((kind) => (
          <SelectItem key={kind} value={kind}>
            {EXPENSE_KIND_LABELS[kind]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
