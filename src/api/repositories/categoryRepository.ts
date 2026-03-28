import { getJson } from '../httpClient';
import type { Category } from '../../types/entities';

export function getCategories(): Promise<Category[]> {
  return getJson<Category[]>('/categories');
}
