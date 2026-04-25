import { getJson, postJson } from '../httpClient';
import type { Purchase, PurchaseCreatePayload } from '../../types/entities';

interface RepositoryOptions {
    signal?: AbortSignal;
}

export function getPurchases(options?: RepositoryOptions): Promise<Purchase[]> {
    return getJson<Purchase[]>('/purchases', options);
}

export function createPurchase(
    payload: PurchaseCreatePayload,
    options?: RepositoryOptions,
): Promise<Purchase> {
    return postJson<Purchase, PurchaseCreatePayload>('/purchases', payload, options);
}
