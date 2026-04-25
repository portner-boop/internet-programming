import { getJson, patchJson, postJson } from '../httpClient';
import type { EntityId, Seller } from '../../types/entities';

interface RepositoryOptions {
  signal?: AbortSignal;
}

export function getSellers(options?: RepositoryOptions): Promise<Seller[]> {
  return getJson<Seller[]>('/sellers', options);
}

export function createSeller(
  payload: Omit<Seller, 'id'>,
  options?: RepositoryOptions,
): Promise<Seller> {
  return postJson<Seller, Omit<Seller, 'id'>>('/sellers', payload, options);
}

export function updateSeller(
  id: EntityId,
  payload: Omit<Seller, 'id'>,
  options?: RepositoryOptions,
): Promise<Seller> {
  return patchJson<Seller, Omit<Seller, 'id'>>(`/sellers/${id}`, payload, options);
}
