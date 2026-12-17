export interface WorkerErrorDetail {
  code: string;
  message: string;
  requestId?: string;
}

export interface WorkerErrorResponse {
  ok: false;
  error: WorkerErrorDetail;
}

export interface HealthResponse {
  ok: boolean;
  service: string;
}

export type ApiErrorCode =
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'ABORTED'
  | 'RATE_LIMITED'
  | 'NOT_FOUND'
  | 'BAD_REQUEST'
  | 'SERVER_ERROR'
  | 'HTTP_ERROR'
  | 'PARSE_ERROR';

export interface ApiErrorOptions {
  code: ApiErrorCode;
  status: number | null;
  workerCode?: string;
  requestId?: string;
  isRetryable: boolean;
  cause?: unknown;
}

/**
 * Normalized error thrown by the centralized API client for HTTP, network,
 * timeout, cancellation, and response-parsing failures.
 */
export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number | null;
  readonly workerCode?: string;
  readonly requestId?: string;
  readonly isRetryable: boolean;

  constructor(message: string, options: ApiErrorOptions) {
    super(message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = 'ApiError';
    this.code = options.code;
    this.status = options.status;
    this.workerCode = options.workerCode;
    this.requestId = options.requestId;
    this.isRetryable = options.isRetryable;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export type QueryParamValue = string | number | boolean | null | undefined;

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  params?: Record<string, QueryParamValue>;
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}
