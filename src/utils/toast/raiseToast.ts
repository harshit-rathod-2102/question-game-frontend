import type { ErrorDetail } from "@/common/interfaces/api";
import { ToastConstants } from "@/utils/constants";
import { showToast } from "@/utils/toast/showToast";

/**
 * Raise error toast based on the array of errors.
 * If no errors are provided, it will show a default error toast.
 * @param {ErrorDetail[] | undefined} errors - The array of errors
 * @param {string} fallbackMessage - Fallback message if no errors provided
 */
const raiseErrorToast = (
  errors: ErrorDetail[] | undefined,
  fallbackMessage = "Something went wrong. Please try again."
) => {
  if (!errors || errors.length === 0) {
    showToast(ToastConstants.ERROR, fallbackMessage);
    return;
  }

  // Show first error as toast (to avoid multiple toasts)
  const firstError = errors[0];
  showToast(ToastConstants.ERROR, firstError.message);
};

/**
 * Raise success toast
 * @param {string} message - Success message
 */
const raiseSuccessToast = (message: string) => {
  showToast(ToastConstants.SUCCESS, message);
};

/**
 * Raise warning toast
 * @param {string} message - Warning message
 */
const raiseWarningToast = (message: string) => {
  showToast(ToastConstants.WARNING, message);
};

export { raiseErrorToast, raiseSuccessToast, raiseWarningToast };
