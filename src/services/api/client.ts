import { buildApiUrl } from './endpoints';
import {
  ApiError,
  type ApiErrorCode,
  type ApiRequestOptions,
  type WorkerErrorResponse,
} from './types';

export const DEFAULT_TIMEOUT_MS = 15_000;

function isWorkerErrorResponse(value: unknown): value is WorkerErrorResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  if (record.ok !== false || typeof record.error !== 'object' || record.error === null) {
    return false;
  }
  const errorObj = record.error as Record<string, unknown>;
  return typeof errorObj.code === 'string' && typeof errorObj.message === 'string';
}

function mapStatusToErrorCode(status: number): {
  code: ApiErrorCode;
  isRetryable: boolean;
} {
  if (status === 429) {
    return { code: 'RATE_LIMITED', isRetryable: false };
  }
  if (status === 404) {
    return { code: 'NOT_FOUND', isRetryable: false };
  }
  if (status === 400 || status === 422) {
    return { code: 'BAD_REQUEST', isRetryable: false };
  }
  if (status >= 500) {
    return { code: 'SERVER_ERROR', isRetryable: true };
  }
  return { code: 'HTTP_ERROR', isRetryable: false };
}

/**
 * Executes an HTTP request against the Cloudflare Worker API with timeout,
 * AbortSignal cancellation, and normalized error handling.
 */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const {
    method = 'GET',
    params,
    headers,
    body,
    signal,
    timeoutMs = DEFAULT_TIMEOUT_MS,
  } = options;

  if (signal?.aborted) {
    throw new ApiError('Request was cancelled.', {
      code: 'ABORTED',
      status: null,
      isRetryable: false,
    });
  }

  const url = buildApiUrl(path, params);
  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => {
    controller.abort();
  };

  signal?.addEventListener('abort', onExternalAbort, { once: true });

  const timeoutId =
    timeoutMs > 0
      ? setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, timeoutMs)
      : undefined;

  let response: Response;
  try {
    const requestHeaders: Record<string, string> = {
      Accept: 'application/json',
      ...headers,
    };

    const hasBody = body !== undefined && method !== 'GET';
    if (hasBody && !requestHeaders['Content-Type']) {
      requestHeaders['Content-Type'] = 'application/json';
    }

    response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: hasBody ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (error) {
    if (timedOut) {
      throw new ApiError(`Request timed out after ${timeoutMs}ms.`, {
        code: 'TIMEOUT',
        status: null,
        isRetryable: true,
        cause: error,
      });
    }

    if (
      signal?.aborted ||
      (error instanceof Error && error.name === 'AbortError')
    ) {
      throw new ApiError('Request was cancelled.', {
        code: 'ABORTED',
        status: null,
        isRetryable: false,
        cause: error,
      });
    }

    throw new ApiError(
      'Unable to reach the server. Please check your internet connection.',
      {
        code: 'NETWORK_ERROR',
        status: null,
        isRetryable: true,
        cause: error,
      }
    );
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    signal?.removeEventListener('abort', onExternalAbort);
  }

  const headerRequestId = response.headers.get('x-request-id') ?? undefined;

  if (response.status === 204) {
    return undefined as T;
  }

  const rawText = await response.text();
  let parsedBody: unknown = undefined;

  if (rawText.length > 0) {
    try {
      parsedBody = JSON.parse(rawText);
    } catch (error) {
      if (response.ok) {
        throw new ApiError('Received an invalid JSON response from the server.', {
          code: 'PARSE_ERROR',
          status: response.status,
          requestId: headerRequestId,
          isRetryable: false,
          cause: error,
        });
      }
    }
  }

  if (!response.ok) {
    const { code, isRetryable } = mapStatusToErrorCode(response.status);

    if (isWorkerErrorResponse(parsedBody)) {
      throw new ApiError(parsedBody.error.message, {
        code,
        status: response.status,
        workerCode: parsedBody.error.code,
        requestId: parsedBody.error.requestId ?? headerRequestId,
        isRetryable,
      });
    }

    throw new ApiError(`Request failed with status ${response.status}.`, {
      code,
      status: response.status,
      requestId: headerRequestId,
      isRetryable,
    });
  }

  return parsedBody as T;
}

export function apiGet<T>(
  path: string,
  options?: Omit<ApiRequestOptions, 'method' | 'body'>
): Promise<T> {
  return apiRequest<T>(path, { ...options, method: 'GET' });
}
