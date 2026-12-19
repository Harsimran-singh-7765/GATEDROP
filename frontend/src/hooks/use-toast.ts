import { toast as sonnerToast } from "sonner";
import type { ReactNode } from "react";

type ToastOptions = {
  title?: ReactNode;
  description?: ReactNode;
  variant?: "default" | "destructive";
};

/** Backwards compatible page hook backed by the single app-wide Sonner system. */
export function useToast() {
  return {
    toast: ({ title, description, variant }: ToastOptions) => {
      const message = title ?? description ?? "";
      const options = { description: title ? description : undefined };
      return variant === "destructive"
        ? sonnerToast.error(message, options)
        : sonnerToast(message, options);
    },
  };
}

export const toast = (options: ToastOptions) => {
  const message = options.title ?? options.description ?? "";
  const details = { description: options.title ? options.description : undefined };
  return options.variant === "destructive"
    ? sonnerToast.error(message, details)
    : sonnerToast(message, details);
};
