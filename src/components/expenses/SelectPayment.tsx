import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PaymentMethod } from "@/types/expense";
import { useExpensePayments } from "@/hooks/use-expense-payments";

interface SelectPaymentProps {
  value: string;
  onChange: (value: string) => void;
}

export function SelectPayment({ value, onChange }: SelectPaymentProps) {
  const { getPayments } = useExpensePayments();

  const payments = getPayments?.data ?? [];

  const selectedPayment = payments?.find(
    (item: PaymentMethod) => String(item.id) === String(value),
  );

  const handleOnValueChange = (newValue: string | null) => {
    if (newValue !== null) {
      onChange(newValue);
    }
  };

  return (
    <Select value={value} onValueChange={handleOnValueChange}>
      <SelectTrigger className="w-full max-w-64">
        <SelectValue placeholder="Select payment">
          {selectedPayment?.title}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {payments?.map((item: PaymentMethod) => (
          <SelectItem key={item.id} value={String(item.id)}>
            {item.title}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
