import PageHeader from "@/components/common/PageHeader";
import { ExpenseCategoriesCard } from "@/components/settings/expenses/categories/ExpenseCategoriesCard";
import { ExpenseTypesCard } from "@/components/settings/expenses/types/ExpenseTypesCard";
import { PaymentMethodsCard } from "@/components/settings/expenses/payment-methods/PaymentMethodsCard";
import { WishlistCategoriesCard } from "@/components/settings/wishlist/categories/WishlistCategoriesCard";
import { WishlistTagsCard } from "@/components/settings/wishlist/tags/WishlistCategoriesCard";

export default function Settings() {
  return (
    <main className="w-full">
      <PageHeader
        title="Settings"
        description="Manage the preferences that shape your financial experience."
      />
      <div className="grid grid-cols-3 gap-4">
        <ExpenseCategoriesCard />
        <ExpenseTypesCard />
        <PaymentMethodsCard />
        <WishlistCategoriesCard />
        <WishlistTagsCard />
      </div>
    </main>
  );
}
