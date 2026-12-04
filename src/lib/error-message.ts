import { isAxiosError } from "axios";

/** The API's error message (NestJS sends it as `message`), or the fallback. */
export function getErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") return message;
    if (Array.isArray(message) && message.length) return message.join(", ");
  }

  return fallback;
}
