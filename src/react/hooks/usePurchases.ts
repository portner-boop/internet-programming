import { startTransition, useCallback, useEffect, useMemo, useState } from 'react';
import { isAbortError } from '../../api/httpClient';
import { createPurchase, getPurchases } from '../../api/repositories/purchaseRepository';
import type { CarDetails, EntityId, Purchase } from '../../types/entities';

type PurchaseStatus = 'idle' | 'loading' | 'ready' | 'submitting' | 'error';

interface PurchaseFormValues {
    customerName: string;
    customerPhone: string;
    paymentMethod: string;
}

const initialFormValues: PurchaseFormValues = {
    customerName: '',
    customerPhone: '',
    paymentMethod: 'Банковская карта',
};

export function usePurchases(cars: CarDetails[]) {
    const [status, setStatus] = useState<PurchaseStatus>('idle');
    const [error, setError] = useState<string | null>(null);
    const [statusMessage, setStatusMessage] = useState<string>('');
    const [formValues, setFormValues] = useState<PurchaseFormValues>(initialFormValues);
    const [purchases, setPurchases] = useState<Purchase[]>([]);

    useEffect(() => {
        const controller = new AbortController();

        async function loadPurchases(): Promise<void> {
            setStatus('loading');
            setError(null);

            try {
                const purchasesData = await getPurchases({ signal: controller.signal });

                startTransition(() => {
                    setPurchases(purchasesData);
                    setStatus('ready');
                });
            } catch (loadError) {
                if (isAbortError(loadError)) {
                    return;
                }

                setStatus('error');
                setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить покупки.');
            }
        }

        void loadPurchases();

        return () => {
            controller.abort();
        };
    }, []);

    const purchasesWithCar = useMemo(
        () =>
            purchases
                .map((purchase) => {
                    const car = cars.find((item) => String(item.id) === String(purchase.carId));

                    if (!car) {
                        return null;
                    }

                    return {
                        ...purchase,
                        car,
                    };
                })
                .filter((item): item is Purchase & { car: CarDetails } => item !== null),
        [cars, purchases],
    );

    function updateField(field: keyof PurchaseFormValues, value: string): void {
        setFormValues((currentValues) => ({
            ...currentValues,
            [field]: value,
        }));
    }

    const submitPurchase = useCallback(
        async (carId: EntityId): Promise<void> => {
            setStatus('submitting');
            setError(null);

            try {
                const payload = {
                    carId,
                    customerName: formValues.customerName.trim(),
                    customerPhone: formValues.customerPhone.trim(),
                    paymentMethod: formValues.paymentMethod.trim(),
                    createdAt: new Date().toISOString(),
                };

                const createdPurchase = await createPurchase(payload);

                startTransition(() => {
                    setPurchases((currentPurchases) => [createdPurchase, ...currentPurchases]);
                    setFormValues(initialFormValues);
                    setStatus('ready');
                    setStatusMessage('Покупка успешно оформлена. Менеджер свяжется с клиентом.');
                });
            } catch (submitError) {
                setStatus('error');
                setError(submitError instanceof Error ? submitError.message : 'Не удалось оформить покупку.');
            }
        },
        [formValues],
    );

    return {
        error,
        formValues,
        isLoading: status === 'loading',
        isSaving: status === 'submitting',
        purchases: purchasesWithCar,
        status,
        statusMessage,
        submitPurchase,
        updateField,
    };
}
