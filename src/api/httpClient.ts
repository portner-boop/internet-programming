import { API_BASE_URL } from '../config';

type HttpOptions = Pick<RequestInit, 'signal'>;

async function parseResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = `Ошибка ${response.status}: ${response.statusText}`;
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function getJson<T>(path: string, options?: HttpOptions): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    signal: options?.signal,
  });
  return parseResponse<T>(response);
}

export async function postJson<TResponse, TBody>(
  path: string,
  body: TBody,
  options?: HttpOptions,
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: options?.signal,
  });

  return parseResponse<TResponse>(response);
}

export async function patchJson<TResponse, TBody>(
  path: string,
  body: TBody,
  options?: HttpOptions,
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: options?.signal,
  });

  return parseResponse<TResponse>(response);
}

export async function deleteJson(path: string, options?: HttpOptions): Promise<void> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'DELETE',
    signal: options?.signal,
  });

  await parseResponse<void>(response);
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}
