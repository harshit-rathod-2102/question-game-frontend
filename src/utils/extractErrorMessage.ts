import type { ErrorDetail } from "@/common/interfaces/api";
import type { ErrorResponseType } from "@/common/interfaces/common.config";

/**
 * Extract error message from API error response
 * Handles various error formats from the backend
 * @param error - The error object from API
 * @param defaultMessage - Default message if no specific error found
 * @returns Error message string
 */
export const extractErrorMessage = (
  error: unknown,
  defaultMessage = "Something went wrong"
): string => {
  if (!error) return defaultMessage;

  const errorPayload = error as ErrorResponseType;

  // Check for details array (our standard format)
  if (errorPayload?.error?.details && errorPayload.error.details.length > 0) {
    return errorPayload.error.details[0].message;
  }

  // Check for error.message
  if (errorPayload?.error?.message) {
    return errorPayload.error.message;
  }

  // Check for direct message (validation errors)
  if (errorPayload?.message) {
    if (Array.isArray(errorPayload.message)) {
      return errorPayload.message[0];
    }
    return errorPayload.message;
  }

  // Check if error is a string
  if (typeof error === "string") {
    return error;
  }

  // Check for Error instance
  if (error instanceof Error) {
    return error.message;
  }

  return defaultMessage;
};

/**
 * Extract all error messages from API error response
 * @param error - The error object from API
 * @returns Array of error messages
 */
export const extractAllErrorMessages = (error: unknown): string[] => {
  if (!error) return [];

  const errorPayload = error as ErrorResponseType;

  // Check for details array
  if (errorPayload?.error?.details && errorPayload.error.details.length > 0) {
    return errorPayload.error.details.map((d: ErrorDetail) => d.message);
  }

  // Check for message array
  if (errorPayload?.message && Array.isArray(errorPayload.message)) {
    return errorPayload.message;
  }

  // Return single message as array
  const message = extractErrorMessage(error);
  return message ? [message] : [];
};
