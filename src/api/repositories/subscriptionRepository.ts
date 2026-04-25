import { deleteJson, getJson, postJson } from '../httpClient';
import type { EntityId, Subscription, SubscriptionCreatePayload } from '../../types/entities';

interface RepositoryOptions {
    signal?: AbortSignal;
}

export function getSubscriptions(options?: RepositoryOptions): Promise<Subscription[]> {
    return getJson<Subscription[]>('/subscriptions', options);
}

export function createSubscription(
    payload: SubscriptionCreatePayload,
    options?: RepositoryOptions,
): Promise<Subscription> {
    return postJson<Subscription, SubscriptionCreatePayload>('/subscriptions', payload, options);
}

export function removeSubscription(id: EntityId, options?: RepositoryOptions): Promise<void> {
    return deleteJson(`/subscriptions/${id}`, options);
}
