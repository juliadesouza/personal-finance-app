import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/error-message";

/**
 * Runs a settings mutation and shows a success or error toast. Rethrows on
 * error so a form dialog stays open for the user to fix the input.
 */
export async function runWithToast(
  action: () => Promise<unknown>,
  success: string,
  failure: string,
) {
  try {
    await action();
    toast.add({ type: "success", description: success });
  } catch (error) {
    toast.add({ type: "error", description: getErrorMessage(error, failure) });
    throw error;
  }
}
