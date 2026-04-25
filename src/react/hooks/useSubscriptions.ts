import { startTransition, useEffect, useMemo, useState } from 'react';
import { isAbortError } from '../../api/httpClient';
import {
    createSubscription,
    getSubscriptions,
    removeSubscription,
} from '../../api/repositories/subscriptionRepository';
import type { Category, EntityId, Subscription } from '../../types/entities';

type SubscriptionStatus = 'idle' | 'loading' | 'ready' | 'submitting' | 'error';

interface SubscriptionFormValues {
    email: string;
    categoryId: string;
}

export function useSubscriptions(categories: Category[]) {
    const [status, setStatus] = useState<SubscriptionStatus>('idle');
    const [error, setError] = useState<string | null>(null);
    const [statusMessage, setStatusMessage] = useState<string>('');
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [formValues, setFormValues] = useState<SubscriptionFormValues>({
        email: '',
        categoryId: categories[0] ? String(categories[0].id) : '',
    });

    useEffect(() => {
        setFormValues((currentValues) => ({
            ...currentValues,
            categoryId: currentValues.categoryId || (categories[0] ? String(categories[0].id) : ''),
        }));
    }, [categories]);

    useEffect(() => {
        const controller = new AbortController();

        async function loadSubscriptions(): Promise<void> {
            setStatus('loading');
            setError(null);

            try {
                const subscriptionData = await getSubscriptions({ signal: controller.signal });

                startTransition(() => {
                    setSubscriptions(subscriptionData);
                    setStatus('ready');
                });
            } catch (loadError) {
                if (isAbortError(loadError)) {
                    return;
                }

                setStatus('error');
                setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить подписки.');
            }
        }

        void loadSubscriptions();

        return () => {
            controller.abort();
        };
    }, []);

    const subscriptionsWithCategory = useMemo(
        () =>
            subscriptions
                .map((subscription) => {
                    const category = categories.find((item) => String(item.id) === String(subscription.categoryId));

                    if (!category) {
                        return null;
                    }

                    return {
                        ...subscription,
                        category,
                    };
                })
                .filter((item): item is Subscription & { category: Category } => item !== null),
        [categories, subscriptions],
    );

    function updateField(field: keyof SubscriptionFormValues, value: string): void {
        setFormValues((currentValues) => ({
            ...currentValues,
            [field]: value,
        }));
    }

    async function addSubscription(): Promise<void> {
        setStatus('submitting');
        setError(null);

        try {
            const payload = {
                email: formValues.email.trim(),
                categoryId: formValues.categoryId,
                createdAt: new Date().toISOString(),
            };

            const createdSubscription = await createSubscription(payload);

            startTransition(() => {
                setSubscriptions((currentSubscriptions) => [createdSubscription, ...currentSubscriptions]);
                setFormValues((currentValues) => ({
                    ...currentValues,
                    email: '',
                }));
                setStatus('ready');
                setStatusMessage('Подписка добавлена. Новые объявления будут приходить на почту.');
            });
        } catch (submitError) {
            setStatus('error');
            setError(submitError instanceof Error ? submitError.message : 'Не удалось оформить подписку.');
        }
    }

    async function deleteSubscription(id: EntityId): Promise<void> {
        setStatus('submitting');
        setError(null);

        try {
            await removeSubscription(id);

            startTransition(() => {
                setSubscriptions((currentSubscriptions) =>
                    currentSubscriptions.filter((subscription) => String(subscription.id) !== String(id)),
                );
                setStatus('ready');
                setStatusMessage('Подписка удалена.');
            });
        } catch (submitError) {
            setStatus('error');
            setError(submitError instanceof Error ? submitError.message : 'Не удалось удалить подписку.');
        }
    }

    return {
        addSubscription,
        deleteSubscription,
        error,
        formValues,
        isLoading: status === 'loading',
        isSaving: status === 'submitting',
        status,
        statusMessage,
        subscriptions: subscriptionsWithCategory,
        updateField,
    };
}
