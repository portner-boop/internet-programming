import { getJson } from '../httpClient';
import type { Category } from '../../types/entities';

interface RepositoryOptions {
  signal?: AbortSignal;
}

export function getCategories(options?: RepositoryOptions): Promise<Category[]> {
  return getJson<Category[]>('/categories', options);
}
