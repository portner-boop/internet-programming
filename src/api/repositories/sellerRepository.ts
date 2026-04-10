import { getJson, patchJson, postJson } from '../httpClient';
import type { EntityId, Seller } from '../../types/entities';

export function getSellers(): Promise<Seller[]> {
  return getJson<Seller[]>('/sellers');
}

export function createSeller(payload: Omit<Seller, 'id'>): Promise<Seller> {
  return postJson<Seller, Omit<Seller, 'id'>>('/sellers', payload);
}

export function updateSeller(id: EntityId, payload: Omit<Seller, 'id'>): Promise<Seller> {
  return patchJson<Seller, Omit<Seller, 'id'>>(`/sellers/${id}`, payload);
}
