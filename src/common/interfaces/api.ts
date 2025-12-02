interface ApiResponse<D, E = unknown> {
  success: boolean;
  data?: D;
  meta?: MetaData;
  error?: E;
}

export interface DataResponse {
  message: string;
}

interface MetaData {
  locale?: string;
  page?: number;
  offset?: number;
  limit?: number;
  total_pages?: number;
  total_records?: number;
  timezone?: string;
}

interface ErrorDetail {
  field?: string;
  message: string;
}

export type { ApiResponse, ErrorDetail, MetaData };
