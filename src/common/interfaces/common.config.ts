export interface ErrorDetail {
  field?: string;
  message: string;
}

export interface ErrorResponseType {
  success?: boolean;
  error?: {
    statusCode?: number;
    message?: string;
    details?: ErrorDetail[];
    timestamp?: string;
  };
  message?: string | string[];
}
