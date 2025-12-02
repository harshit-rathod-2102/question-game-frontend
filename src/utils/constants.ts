export const ToastConstants = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
} as const;

export type Toast = keyof typeof ToastConstants;
export type ToastType = (typeof ToastConstants)[Toast];
